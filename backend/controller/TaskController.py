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

<<<<<<< HEAD
## Please change path file
DATA_FILE = "/home/king13/Brook/frontend/brook/public/test.json"
=======
>>>>>>> 2de12f3b41de81889ceea17573de99821e8eca70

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


# @route("/task/updateTask", methods=["POST"])
# def updateTask():
#     session = getDBSession()  # เริ่มการเชื่อมต่อฐานข้อมูล
#     try:
#         # รับข้อมูล JSON จาก request
#         data = request.get_json()
#         print(f"Received data: {data}")  # Debug: ดูข้อมูลที่ส่งเข้ามา

#         # รับข้อมูลที่ต้องการ
#         taskId = data.get('taskID')  # Task ID ที่ต้องการแก้ไข
#         taskName = data.get('taskName')  # ชื่อ Task ใหม่
#         description = data.get('description')  # คำอธิบายใหม่
#         priority = data.get('priority')  # Priority ใหม่
#         isComplete = data.get('isComplete')  # สถานะว่าเสร็จสมบูรณ์หรือยัง

#         # ตรวจสอบว่า taskID ถูกส่งมาหรือไม่
#         if not taskId:
#             print("Task ID is missing!")  # Debug
#             return jsonify({'isSuccess': False, 'message': 'Task ID is required!'}), 400

#         # ดึง Task ที่ต้องการแก้ไขจากฐานข้อมูล
#         print(f"Querying Task with ID: {taskId}")  # Debug
#         taskToUpdate = session.selectByID(Task, ID=taskId)
#         print(f"Task retrieved: {taskToUpdate}")  # Debug

#         if not taskToUpdate:
#             print(f"Task with ID {taskId} not found!")  # Debug
#             return jsonify({'isSuccess': False, 'message': 'The task does not exist!'}), 404

#         # แก้ไขเฉพาะฟิลด์ที่ส่งมา
#         if taskName is not None:
#             taskToUpdate.taskName = taskName
#         if description is not None:
#             taskToUpdate.description = description
#         if priority is not None:
#             taskToUpdate.priority = int(priority)
#         if isComplete is not None:
#             taskToUpdate.completedAt = datetime.now() if int(isComplete) == 1 else None

#         # อัปเดตเวลาที่แก้ไขล่าสุด
#         taskToUpdate.updatedAt = datetime.now()

#         # บันทึกการเปลี่ยนแปลงในฐานข้อมูล
#         print(f"Updating Task: {taskToUpdate}")
#         print(f"Task to update details: {taskToUpdate.__dict__}")  # Debug data
#         if session.update(taskToUpdate):
#             print(f"Task updated successfully!")  # Debug
#             return jsonify({'isSuccess': True, 'message': 'Task updated successfully!'}), 200
#         else:
#             print(f"Failed to update Task!")  # Debug
#             return jsonify({'isSuccess': False, 'message': 'Failed to update the task!'}), 500


#     except Exception as e:
#         # จับข้อผิดพลาดและส่งข้อความแจ้งกลับ
#         print(f"Error updating task: {e}")  # Debug
#         return jsonify({'isSuccess': False, 'message': f'Internal Server Error: {str(e)}'}), 500







