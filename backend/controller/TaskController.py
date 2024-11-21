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

        # ตรวจสอบข้อมูลที่จำเป็น
        if not all([taskNameInput, priorityInput, statusInput, description]):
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
                "isSubTask": 1, 
                })
        else:
            new_task = Task().fromDict({
                "taskName": taskNameInput,
                "priority": priorityInput,
                "description": description,
                "createdAt": createdAt,
                "isSubTask": 0, 
        })
        # บันทึก Task ลงในฐานข้อมูล
        if session.insert(new_task):
            return {'isSuccess': True, 'message': 'Task created successfully!'}
        else:
            return {'isSuccess': False, 'message': 'Failed to create task!'}

    except Exception as e:
        logging.error(f"Error creating task: {e}")
        return {'isSuccess': False, 'message': f'Internal Server Error: {str(e)}'}



