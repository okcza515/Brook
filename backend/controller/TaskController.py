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

@route("/task/createTask", methods=["POST"])
def createTask():
    session = getDBSession()
    try:
        # ตรวจสอบว่าคำขอมี JSON หรือไม่
        if not request.is_json:
            return {'isSuccess': False, 'message': 'Request payload must be JSON!'}

        # รับข้อมูล JSON
        data = request.get_json()

        # ดึงข้อมูลที่ส่งมาจาก Client
        taskNameInput = data.get('taskName')  # ตรงกับ field taskName ใน model
        priorityInput = data.get('priority')  # ตรงกับ priority
        statusInput = data.get('status')  # ตรงกับ status
        description = data.get('description', None)  # Optional field
        parentTaskIdInput = data.get('parentTaskId', None)
        createdAt = datetime.now().strftime('%Y-%m-%d %H:%M:%S')# ตั้งค่าเวลาสร้าง
        isSubTasks = (1 if parentTaskIdInput != 0 else 0)

        # ตรวจสอบข้อมูลที่จำเป็น
        if not all([taskNameInput, priorityInput, statusInput]):
            return {'isSuccess': False, 'message': 'Missing required fields!'}

        # ตรวจสอบค่าที่ได้รับ
        try:
            priorityInput = int(priorityInput)
            statusInput = int(statusInput)
        except ValueError:
            return {'isSuccess': False, 'message': 'Priority and status must be integers!'}

        # สร้าง instance ใหม่ของ Task โดยใช้ parentTaskIdInput เช็คว่า เป็น Task or SubTask
        if parentTaskIdInput:
            new_task = Task().fromDict({
                "taskName": taskNameInput,
                "priority": priorityInput,
                "description": description,
                "createdAt": createdAt,
                "parentTaskId": parentTaskIdInput,  
                "isSubTask": isSubTask, 
                })
        else:
            new_task = Task().fromDict({
                "taskName": taskNameInput,
                "priority": priorityInput,
                "description": description,
                "createdAt": createdAt,
        })
        # บันทึก Task ลงในฐานข้อมูล
        if session.insert(new_task):
            return {'isSuccess': True, 'message': 'Task created successfully!'}
        else:
            return {'isSuccess': False, 'message': 'Failed to create task!'}

    except Exception as e:
        logging.error(f"Error creating task: {e}")
        return {'isSuccess': False, 'message': f'Internal Server Error: {str(e)}'}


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