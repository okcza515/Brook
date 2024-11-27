from flask import Flask, request, session
from flask_session import Session
from brook.model.User import User
from brook.model.Phase import Phase
from brook.model.DiagnosingCase import DiagnosingCase
from brook.model.Task import Task
from flask import send_file, jsonify
import json
import logging
from datetime import datetime
from brook.util.DatabaseUtil import getDBSession
from xerial.DateTimeColumn import DateTimeColumn
from brook.util.Router import route


@route("/task/getAllTasks")                        
def getTask():
    session = getDBSession()
    taskList: list[Task] = session.select(Task, "")
    return [i.toDict() for i in taskList]

def getTaskByID_backend(taskID):
    session = getDBSession()
    print(f"Executing query to check for task: {taskID}")
    existing_task: list[Task] = session.select(Task, "WHERE id =?", parameter=[taskID])
    print(f"Query result for {taskID}: {existing_task}")
    return existing_task

@route("/task/createTask", methods=["POST"]) 
def createTask():
    session = getDBSession()
    data = request.get_json()

    taskNameInput = data.get('taskName', None)
    if not taskNameInput:
        return {'isSuccess': False, 'message': 'Task name is required!'}

    # Set default values for missing fields
    taskIdInput = int(data.get('taskId', 0)) 
    descriptionInput = data.get('description', '')  
    priorityInput = int(data.get('priority', 1))  
    statusInput = 1  
    parentTaskIdInput = data.get('parentTaskId', None) 
    isSubTask = data.get('isSubTask', None) 
    createdAt = (DateTimeColumn().getNowString()())
    # assignTo = data.get('assignTo',None)

    print(f"Received input: taskId={taskIdInput}, taskName={taskNameInput}, description={descriptionInput}, priority={priorityInput}, parentTaskId={parentTaskIdInput},startDateTime={createdAt}")

    if parentTaskIdInput:
        newTask = Task().fromDict({
            "taskID": taskIdInput,
            "taskName": taskNameInput,
            "description": descriptionInput,
            "priority": priorityInput,
            "status": statusInput,
            "isSubTask": isSubTask, 
            "parentTaskId": parentTaskIdInput,
            "createdAt": createdAt
        })
    else :
        newTask = Task().fromDict({
            "taskID": taskIdInput,
            "taskName": taskNameInput,
            "description": descriptionInput,
            "priority": priorityInput,
            "status": statusInput,
            "isSubTask": isSubTask, 
            "createdAt" : createdAt
            # "assignTo": assignTo
        })
    # Insert the new Phase into the database
    if session.insert(newTask):  # Checks if the insertion is successful
        return {'isSuccess': True, 'message': 'Task created successfully!'}
    else:
        return {'isSuccess': False, 'message': 'Failed to create Task!'}
    
@route('/task/editTask', methods=['POST'])
def editTask():
    session = getDBSession()  
    try:
        data = request.get_json()
        taskId = data.get('id')  
        taskName = data.get('taskName') 
        description = data.get('description')
        priority = data.get('priority')
        status = data.get('status') 
        assignTo = data.get('assignTo')

        if not taskId:
            return ({'isSuccess': False, 'message': 'Task ID is required!'}), 400
        try:
            taskId = int(taskId)
        except ValueError:
            return jsonify({'isSuccess': False, 'message': 'Invalid Task ID! Must be an integer.'}), 400
        taskToUpdate = session.selectByID(Task, ID=taskId)
        if not taskToUpdate:
            return jsonify({'isSuccess': False, 'message': f'Task with ID {taskId} not found!'}), 404
        if taskName is not None:
            taskToUpdate.taskName = taskName
        if description is not None:
            taskToUpdate.description = description
        # if assignTo is not None:
        #     taskToUpdate.assignTo = assignTo    
        if status is not None:
            try:
                status = int(status)
                if status < 1 or status > 3:
                    return jsonify({'isSuccess': False, 'message': 'Status must be between 1 and 3!'}), 400
                taskToUpdate.status = status
            except ValueError:
                return jsonify({'isSuccess': False, 'message': 'Status must be an integer!'}), 
        if priority is not None:
            try:
                priority = int(priority)
                if priority < 1 or priority > 4:
                    return jsonify({'isSuccess': False, 'message': 'Priority must be between 1 and 3!'}), 400
                taskToUpdate.priority = priority
            except ValueError:
                return jsonify({'isSuccess': False, 'message': 'Priority must be an integer!'}), 400
        taskToUpdate.updatedAt = datetime.now()
        session.update(taskToUpdate)
        return jsonify({'isSuccess': True, 'message': 'Task updated successfully!'}), 200
    except Exception as e:
        return jsonify({'isSuccess': False, 'message': f'Internal Server Error: {str(e)}'}), 500

@route('/task/delete/<int:id>', methods=['DELETE'])
def deleteTask(id):
    session = getDBSession()
    try:
        taskId = id
        taskToDelete = session.select(Task,"WHERE id= ?",parameter=[taskId])
        if (taskToDelete == []):
            return {'isSuccess': False, 'message': 'The task doesnt exist for deleting!'}
        session.drop(taskToDelete[0])
        if(session.drop(taskToDelete[0])):
                return{'isSuccess': True, 'message': 'Delete Task successful!'}
        else:
            return {'isSuccess': False, 'message': 'Delete Task failed!'}
    except:
        return {"isSuccess": False, "message": "Delete fail"}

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