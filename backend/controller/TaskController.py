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
            return jsonify({'isSuccess': False, 'message': 'Request payload must be JSON!'}), 400

        # รับข้อมูล JSON
        data = request.get_json()
        print(f"Received JSON: {data}")  # Debug log

        # ดึงข้อมูลที่ส่งมาจาก Client
        taskNameInput = data.get('taskName')  # ตรงกับ field taskName ใน model
        priorityInput = data.get('priority')  # ตรงกับ priority
        statusInput = data.get('status')  # ตรงกับ status
        description = data.get('description', None)  # Optional field

        # ตรวจสอบข้อมูลที่จำเป็น
        if not all([taskNameInput, priorityInput, statusInput]):
            return jsonify({'isSuccess': False, 'message': 'Missing required fields!'}), 400

        # ตรวจสอบค่าที่ได้รับ
        try:
            priorityInput = int(priorityInput)
            statusInput = int(statusInput)
        except ValueError:
            return jsonify({'isSuccess': False, 'message': 'Priority and status must be integers!'}), 400

        # ตั้งค่าเวลาสร้าง
        createdAt = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

        # สร้าง instance ใหม่ของ Task
        new_task = Task().fromDict({
            "taskName": taskNameInput,
            "priority": priorityInput,
            "status": statusInput,
            "description": description,
            "createdAt": createdAt,
        })
        print(f"New Task: {new_task.toDict()}")  # Debug log

        # บันทึก Task ลงในฐานข้อมูล
        if session.insert(new_task):
            return jsonify({'isSuccess': True, 'message': 'Task created successfully!'}), 201
        else:
            return jsonify({'isSuccess': False, 'message': 'Failed to create task!'}), 500

    except Exception as e:
        logging.error(f"Error creating task: {e}")
        return jsonify({'isSuccess': False, 'message': f'Internal Server Error: {str(e)}'}), 500


@route("/task/updateTask", methods=["POST"])
def updateTask():
    session = getDBSession()  # เริ่มการเชื่อมต่อฐานข้อมูล
    try:
        # รับข้อมูล JSON จาก request
        data = request.get_json()

        # รับข้อมูลที่ต้องการ
        taskId = data.get('taskID')  # Task ID ที่ต้องการแก้ไข
        taskName = data.get('taskName')  # ชื่อ Task ใหม่
        description = data.get('description')  # คำอธิบายใหม่
        priority = data.get('priority')  # Priority ใหม่
        status = data.get('status')  # สถานะของ Task

        # ตรวจสอบว่า taskID ถูกส่งมาหรือไม่
        if not taskId:
            return jsonify({'isSuccess': False, 'message': 'Task ID is required!'}), 400

        try:
            taskId = int(taskId)
        except ValueError:
            return jsonify({'isSuccess': False, 'message': 'Invalid Task ID! Must be an integer.'}), 400

        # ดึง Task ที่ต้องการแก้ไขจากฐานข้อมูล
        taskToUpdate = session.selectByID(Task, ID=taskId)
        if not taskToUpdate:
            return jsonify({'isSuccess': False, 'message': f'Task with ID {taskId} not found!'}), 404

        # อัปเดตฟิลด์เฉพาะที่ส่งมา
        if taskName is not None:
            taskToUpdate.taskName = taskName
        if description is not None:
            taskToUpdate.description = description
        if priority is not None:
            try:
                priority = int(priority)
                if priority < 1 or priority > 4:
                    return jsonify({'isSuccess': False, 'message': 'Priority must be between 1 and 4!'}), 400
                taskToUpdate.priority = priority
            except ValueError:
                return jsonify({'isSuccess': False, 'message': 'Priority must be an integer!'}), 400
        if status is not None:
            try:
                status = int(status)
                if status < 1 or status > 3:
                    return jsonify({'isSuccess': False, 'message': 'Status must be between 1 and 3!'}), 400
                taskToUpdate.status = status
                # อัปเดต completedAt หาก status เป็น 1 (สมบูรณ์)
                taskToUpdate.completedAt = datetime.now() if status == 1 else None
            except ValueError:
                return jsonify({'isSuccess': False, 'message': 'Status must be an integer!'}), 400

        # อัปเดตเวลาที่แก้ไขล่าสุด
        taskToUpdate.updatedAt = datetime.now()

        # บันทึกการเปลี่ยนแปลงในฐานข้อมูล
        session.update(taskToUpdate)
        return jsonify({'isSuccess': True, 'message': 'Task updated successfully!'}), 200

    except Exception as e:
        # จับข้อผิดพลาดและส่งข้อความแจ้งกลับ
        return jsonify({'isSuccess': False, 'message': f'Internal Server Error: {str(e)}'}), 500





