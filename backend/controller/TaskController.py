from flask import Flask, request, session
from flask_session import Session
from brook.model.User import User
from brook.model.Phase import Phase
from brook.model.DiagnosingCase import DiagnosingCase
from brook.model.Task import Task,ListInSubTask,SubTask
from flask import send_file, jsonify
import json
from datetime import datetime


from util.DatabaseUtil import getDBSession
from xerial.DateTimeColumn import DateTimeColumn
from brook.util.Router import route

@route("/getAllTasks")                        
def getTask():
    session = getDBSession()
    taskList: list[Task] = session.select(Task, "")
    return [i.toDict() for i in taskList]

@route("/getAllSubTasks")
def getSubTask():
    session = getDBSession()
    subTaskList: list[SubTask] = session.select(SubTask, "")
    return [i.toDict() for i in subTaskList]

@route("/getAllListInSubTask")
def getListInSubTask():
    session = getDBSession()
    ListSubTaskList: list[ListInSubTask] = session.select(ListInSubTask, "")
    return [i.toDict() for i in ListSubTaskList]

@route("/task/createTask", methods=["POST"])
def createTask():
    session = getDBSession()
    try:
        data = request.get_json()

        taskNameInput = data.get('name')
        priorityInput = data.get('priority')
        statusInput = data.get('status')
        phaseId = data.get('phaseId')
        assignTo = data.get('assignTo')
        diagnosingCaseId = data.get('diagnosingCaseId')
        description = data.get('description', None)
        referenceTaskId = data.get('referenceTaskId', None)

        # ตรวจสอบข้อมูลที่จำเป็น
        if not all([taskNameInput, priorityInput, statusInput, phaseId, assignTo, diagnosingCaseId]):
            return jsonify({'isSuccess': False, 'message': 'Missing required fields!'}), 400

        #(แปลงเป็นสตริง)
        createdAt = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

        new_task = Task().fromDict({
            "name": taskNameInput,
            "priority": int(priorityInput),
            "status": int(statusInput),
            "phaseId": int(phaseId),
            "assignTo": int(assignTo),
            "diagnosingCaseId": int(diagnosingCaseId),
            "description": description,
            "referenceTaskId": referenceTaskId,
            "createdAt": createdAt,  # ใช้สตริงแทน datetime
        })

        # บันทึก Task ลงฐานข้อมูล
        if session.insert(new_task):
            return jsonify({'isSuccess': True, 'message': 'Create Task successfully!'})
        else:
            return jsonify({'isSuccess': False, 'message': 'Create Task failed!'}), 500
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({'isSuccess': False, 'message': f'Internal Server Error: {str(e)}'}), 500




