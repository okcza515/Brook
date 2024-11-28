from flask import Flask, request, session
from flask_session import Session
from brook.model.User import User
from brook.model.Phase import Phase
from brook.model.DiagnosingCase import DiagnosingCase
from brook.model.Task import Task
from flask import send_file, jsonify
from datetime import datetime
from brook.util.DatabaseUtil import getDBSession
from xerial.DateTimeColumn import DateTimeColumn
from brook.util.Router import route
from brook.model.UserRole import UserRole, GUEST, TECHNICIAN, DOCTOR, ADMIN
from brook.util.InputValidation import validateInput
from brook.controller.UserController import checkPermission


@route("/task/queryAllTasks")                        
def queryTask():
    session = getDBSession()
    taskList: list[Task] = session.select(Task, "")
    return [i.toDict() for i in taskList]



@route("/task/createTask", methods=["POST"]) 
def createTask(): 
    # try:
    #     checkPermission(expectedRole=role[0])  # ตรวจสอบ role แรก
    # except:
    #     checkPermission(expectedRole=role[1])  # หากไม่ผ่าน ตรวจสอบ role ที่สอง
    session = getDBSession()
    data = request.get_json()

    task: Task = Task().fromDict(data)
    task.validate()

    print(f"Received input: taskId={task.id}, taskName={task.taskName}, priority={task.priority}, parentTaskId={task.parentTaskId}, assignTo={task.assignTo}")
    if task.parentTaskId:
        newTask = Task().fromDict({
            "taskID": task.id,
            "taskName": task.taskName,
            "description": task.description,
            "priority": task.priority,
            "status": task.status,
            "isSubTask": task.isSubTask, 
            "parentTaskId": task.parentTaskId,
            "assignTo": task.assignTo,
            "phaseId": task.phaseId,
            "diagnosingCaseId": task.diagnosingCaseId,
        })
    else :
        newTask = Task().fromDict({
            "taskID": task.id,
            "taskName": task.taskName,
            "description": task.description,
            "priority": task.priority,
            "status": task.status,
            "isSubTask": task.isSubTask, 
            "assignTo": task.assignTo,
            "phaseId": task.phaseId,
            "diagnosingCaseId": task.diagnosingCaseId,
        })
        # Insert the new Phase into the database
    if session.insert(newTask):  # Checks if the insertion is successful
        return {'isSuccess': True, 'message': 'Task created successfully!'}
    else:
        return {'isSuccess': False, 'message': 'Failed to create Task!'}
    
@route('/task/editTask', methods=['POST'])
def editTask(): 
    # try:
    #     checkPermission(expectedRole=role[0])  # ตรวจสอบ role แรก
    # except:
    #     checkPermission(expectedRole=role[1])  # หากไม่ผ่าน ตรวจสอบ role ที่สอง
    session = getDBSession()  
    try:
        data = request.get_json()
        task: Task = Task().fromDict(data)
        task.validate()

        if not task.id:
            return ({'isSuccess': False, 'message': 'Task ID is required!'})
        try:
            taskId = int(task.id)
        except ValueError:
            return {'isSuccess': False, 'message': 'Invalid Task ID! Must be an integer.'}
        taskToUpdate = session.selectByID(Task, ID=taskId)
        if not taskToUpdate:
            return {'isSuccess': False, 'message': f'Task with ID {taskId} not found!'}
        if task.taskName is not None:
            taskToUpdate.taskName = task.taskName
        if task.description is not None:
            taskToUpdate.description = task.description
        if task.phaseId is not None:
            taskToUpdate.phaseId = int(task.phaseId)
        if task.diagnosingCaseId is not None:
            taskToUpdate.diagnosingCaseId = int(task.diagnosingCaseId)
        if task.assignTo is not None:
            taskToUpdate.assignTo = task.assignTo    
        if task.status is not None:
            try:
                status = int(task.status)
                if status < 1 or status > 3:
                    return {'isSuccess': False, 'message': 'Status must be between 1 and 3!'}
                taskToUpdate.status = status
            except ValueError:
                return {'isSuccess': False, 'message': 'Status must be an integer!'}
        if task.priority is not None:
            try:
                priority = int(task.priority)
                if priority < 1 or priority > 4:
                    return{'isSuccess': False, 'message': 'Priority must be between 1 and 3!'}
                taskToUpdate.priority = priority
            except ValueError:
                return {'isSuccess': False, 'message': 'Priority must be an integer!'}
        session.update(taskToUpdate)
        return{'isSuccess': True, 'message': 'Task updated successfully!'}
    except Exception as e:
        return {'isSuccess': False, 'message': f'Internal Server Error: {str(e)}'}

@route('/task/delete/<int:id>', methods=['DELETE'])
def deleteTask(id):  # , role = [TECHNICIAN, ADMIN]
    session = getDBSession()
    try:
        # Validate the input ID
        taskId = validateInput({"id": id}, "id", int)

        # Check if the task exists
        taskToDelete = session.select(Task, "WHERE id = ?", parameter=[taskId])
        if not taskToDelete:
            return {'isSuccess': False, 'message': 'The task doesnt exist for deleting!'}  # Task does not exist

        # Attempt to delete the task
        session.drop(taskToDelete[0])

        # Verify that the task is actually deleted
        taskStillExists = session.select(Task, "WHERE id = ?", parameter=[taskId])
        if not taskStillExists:
            return {'isSuccess': True, 'message': 'Success'}
        else:
            return {'isSuccess': False, 'message': 'Failed'}
    except Exception as e:
        print(f"Error during deletion: {e}") 
        return {"isSuccess": False, "message": "Failed"}

# def getTaskByID_backend(taskID):
#     session = getDBSession()
#     print(f"Executing query to check for task: {taskID}")
#     existing_task: list[Task] = session.select(Task, "WHERE id =?", parameter=[taskID])
#     print(f"Query result for {taskID}: {existing_task}")
#     return existing_task

# @route("/task/createTask", methods=["POST"])
# def createTask():
#     session = getDBSession()
#     data = request.get_json()

#     parentTaskIdInput = data.get('parentTaskId', None) 
#     isSubTask = (1 if parentTaskIdInput != 0 else 0) 
#     taskNameInput, descriptionInput, priorityInput, statusInput  = extractTaskData(data)
#     createdAt = datetime.now().strftime('%Y-%m-%d %H:%M:%S')   
    
#     print(f"get form: {taskNameInput} {descriptionInput} {priorityInput} ParentTaskId: {parentTaskIdInput}")

#     if parentTaskIdInput:
#         newTask = Task().fromDict({
#             "taskname": taskNameInput,
#             "priority": priorityInput,
#             "description": descriptionInput,
#             "createdAt": createdAt,
#             "isSubTask": isSubTask, 
#             "parentTaskId": parentTaskIdInput,  
#         })
#     else:
#         newTask = Task().fromDict({
#             "taskname": taskNameInput,
#             "priority": priorityInput,
#             "description": descriptionInput,
#             "createdAt": createdAt,
#             "isSubTask": isSubTask, 
#         })
#     if session.insert(newTask):
#         return {'isSuccess': True, 'message': 'Create task successfully!'}
#     else:
#         return {'isSuccess': False, 'message': 'Create task failed!'}

# @route("/task/editTask", methods=["POST"])
# def editTask():
#     session = getDBSession()
#     data = request.get_json()

#     taskIdInput = data.get('id', None)
#     taskToEdit = getTaskByID_backend(taskIdInput) 
#     taskNameInput, descriptionInput, priorityInput, statusInput = extractTaskData(data)

#     print(f"get form: {taskIdInput} {taskNameInput} {priorityInput} {statusInput} {descriptionInput}")
#     if  (taskIdInput == []):
#         return {'isSuccess': False, 'message': 'Task ID is required for editing!'}
#     if (taskToEdit == []):
#         return {'isSuccess': False, 'message': 'The task does not exist for editing!'}
#     else :
#         taskToEdit[0].taskName = taskNameInput
#         taskToEdit[0].description = descriptionInput
#         taskToEdit[0].priority = priorityInput
#         taskToEdit[0].status = statusInput

#     if session.update(taskToEdit[0]) is None: 
#         return {'isSuccess': True, 'message': 'Edit task successful!'}
#     else:
#         return {'isSuccess': False, 'message': 'Edit task failed!'}

# @route("/task/deleteTaskByID", methods=["DELETE"])
# def deleteTaskByID():
#     session = getDBSession()
#     data = request.get_json() 
#     taskIdInput = int(data.get('taskID', None))
#     taskToDelete = getTaskByID_backend(taskIdInput)
#     if (taskToDelete == []):
#         return {'isSuccess': False, 'message': 'The task doesnt exist for deleting!'}
#     if session.drop(taskToDelete[0]):
#         print(taskToDelete)
#         return {'isSuccess': True, 'message': 'Delete Task successful!'}
#     else:                       
#         return {'isSuccess': False, 'message': 'Delete Task failed!'}