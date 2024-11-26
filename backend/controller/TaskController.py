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

def extractTaskData(data):
    taskIdInput = data.get('id', None)
    taskNameInput = data.get('taskname', None)
    descriptionInput = data.get('description', None)
    priorityInput = int(data.get('priority', None))
    statusInput = data.get('status', None)
    parentTaskIdInput = data.get('parentTaskId', None) 
    isSubTask = (1 if parentTaskIdInput != 0 else 0) 

    return taskIdInput, taskNameInput, descriptionInput, priorityInput, statusInput, parentTaskIdInput, isSubTask


@route("/task/createTask", methods=["POST"])
def createTask():
    session = getDBSession()
    data = request.get_json()

    taskNameInput = data.get('name', None)
    descriptionInput = data.get('description', None)
    priorityInput = int(data.get('priority', None))
    parentTaskIdInput = data.get('parentTaskId', None)  # เพิ่มการดึงข้อมูล parentTaskId
    createdAt = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    
    print(f"get form: {taskNameInput} {descriptionInput} {priorityInput} ParentTaskId: {parentTaskIdInput}")

    if parentTaskIdInput:
        newTask = Task().fromDict({
            "name": taskNameInput,
            "priority": priorityInput,
            "description": descriptionInput,
            "createdAt": createdAt,
            "isSubTask": 1, 
            "parentTaskId": parentTaskIdInput,  
        })
    else:
        newTask = Task().fromDict({
            "name": taskNameInput,
            "priority": priorityInput,
            "description": descriptionInput,
            "createdAt": createdAt,
            "isSubTask": 0, 
        })
    if session.insert(newTask):
        return {'isSuccess': True, 'message': 'Create task successfully!'}
    else:
        return {'isSuccess': False, 'message': 'Create task failed!'}
    
@route("/task/editTask", methods=["POST"])
def editTask():
    session = getDBSession()
    data = request.get_json()

    taskIdInput = data.get('id', None)
    taskNameInput = data.get('taskname', None)
    descriptionInput = data.get('description', None)
    priorityInput = data.get('priority', None)
    statusInput = data.get('status', None)
    taskToEdit = getTaskByID_backend(taskIdInput) 

    print(f"get form: {taskIdInput} {taskNameInput} {priorityInput} {statusInput} {descriptionInput}")
    if  (taskIdInput == []):
        return {'isSuccess': False, 'message': 'Task ID is required for editing!'}
    if (taskToEdit == []):
        return {'isSuccess': False, 'message': 'The task does not exist for editing!'}
    else :
        taskToEdit[0].taskName = taskNameInput
        taskToEdit[0].description = descriptionInput
        taskToEdit[0].priority = priorityInput
        taskToEdit[0].status = statusInput

    if session.update(taskToEdit[0]) is None: 
        return {'isSuccess': True, 'message': 'Edit task successful!'}
    else:
        return {'isSuccess': False, 'message': 'Edit task failed!'}

@route("/task/editTask", methods=["POST"])
def editTask():
    session = getDBSession()
    data = request.get_json()

    taskIdInput = data.get('id', None)
    taskNameInput = data.get('taskname', None)
    descriptionInput = data.get('description', None)
    priorityInput = data.get('priority', None)
    statusInput = data.get('status', None)
    taskToEdit = getTaskByID_backend(taskIdInput) 
    
    print(f"get form: {taskIdInput} {taskNameInput} {priorityInput} {statusInput} {descriptionInput}")
    
    if  (taskIdInput == []):
        return {'isSuccess': False, 'message': 'Task ID is required for editing!'}
    
    if (taskToEdit == []):
        return {'isSuccess': False, 'message': 'The task does not exist for editing!'}
    else :
        taskToEdit[0].taskName = taskNameInput
        taskToEdit[0].description = descriptionInput
        taskToEdit[0].priority = priorityInput
        taskToEdit[0].status = statusInput

    if session.update(taskToEdit[0]) is None: 
        return {'isSuccess': True, 'message': 'Edit task successful!'}
    else:
        return {'isSuccess': False, 'message': 'Edit task failed!'}

@route("/task/deleteTaskByID", methods=["DELETE"])
def deleteTaskByID():
    session = getDBSession()
    data = request.get_json() 
    taskIdInput = int(data.get('taskID', None))
    taskToDelete = getTaskByID_backend(taskIdInput)
    if (taskToDelete == []):
        return {'isSuccess': False, 'message': 'The task doesnt exist for deleting!'}
    if session.drop(taskToDelete[0]):
        print(taskToDelete)
        return {'isSuccess': True, 'message': 'Delete Task successful!'}
    else:                       
        return {'isSuccess': False, 'message': 'Delete Task failed!'}

    
def getTaskByID_backend(taskID):
    session = getDBSession()
    print(f"Executing query to check for task: {taskID}")
    existing_task: list[Task] = session.select(Task, "WHERE id =?", parameter=[taskID])
    print(f"Query result for {taskID}: {existing_task}")
    return existing_task

@route("/task/deleteTaskByID", methods=["DELETE"])
def deleteTaskByID():
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    taskIdInput = int(data.get('taskID', None))
    taskToDelete = getTaskByID_backend(taskIdInput)
    if (taskToDelete == []):
        return {'isSuccess': False, 'message': 'The task doesnt exist for deleting!'}
    #check if there is any project in this task, if there is, do not delete
    if session.drop(taskToDelete[0]):
        print(taskToDelete)
        return {'isSuccess': True, 'message': 'Delete Task successful!'}
    else:                       
        return {'isSuccess': False, 'message': 'Delete Task failed!'}