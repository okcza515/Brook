from flask import Flask, request, session
from flask_session import Session
from brook.model.User import User
from brook.model.Phase import Phase
from brook.model.DiagnosingCase import DiagnosingCase
from brook.model.Task import Task
from flask import request, jsonify
import json
import logging
from datetime import datetime
from brook.model.UserRole import UserRole, GUEST, TECHNICIAN, DOCTOR, ADMIN
from brook.util.DatabaseUtil import getDBSession
from xerial.DateTimeColumn import DateTimeColumn
from brook.util.Router import route
from brook.util.InputValidation import validateInput
from brook.controller.UserController import checkPermission

#################################################
# region :function that are not called by  but used in backend
def queryAllTask():
    dbSession = getDBSession()
    try:
        taskList: list[Task] = dbSession.select(Task, "")
        return taskList
    except:
        raise Exception("Error querying all tasks")

def queryAllTaskByDiagnosingCaseId(diagnosingCaseId):
    dbSession = getDBSession()
    clause = "WHERE diagnosingCaseId=?"
    params = [diagnosingCaseId]
    
    try:
        taskList: list[Task] = dbSession.select(Task, clause, parameter=params)
        return taskList
    except:
        raise Exception(f"Error querying tasks for diagnosingCaseId: {diagnosingCaseId}")

def queryAllTaskByPhaseId(phaseId):
    dbSession = getDBSession()
    clause = "WHERE phaseId=?"
    params = [phaseId]
    
    try:
        taskList: list[Task] = dbSession.select(Task, clause, parameter=params)
        return taskList
    except:
        raise Exception(f"Error querying tasks for phaseId: {phaseId}")
    
def queryAllTaskByAssignTo(assignTo):
    dbSession = getDBSession()
    clause = "WHERE assignTo=?"
    params = [assignTo]
    
    try:
        taskList: list[Task] = dbSession.select(Task, clause, parameter=params)
        return taskList
    except:
        raise Exception(f"Error querying tasks for assignTo: {assignTo}")

def queryTaskMemberMapper(taskId, userId):
    dbSession = getDBSession()
    clause = "WHERE diagnosingCaseId=? AND assignTo=?"
    params = [taskId, userId]
    
    try:
        taskMemberMapper: list[Task] = dbSession.select(Task, clause, parameter=params)
        return taskMemberMapper
    except:
        raise Exception("Error querying task member mapper")

def queryAllTaskMemberMapperByTaskId(taskId, isRelated=True):
    dbSession = getDBSession()
    clause = "WHERE diagnosingCaseId=?"
    params = [taskId]
    
    try:
        taskMemberMapper: list[Task] = dbSession.select(Task, clause, parameter=params, isRelated=isRelated)
        userList: list[User] = [i.assignTo for i in taskMemberMapper]  # รายการผู้ใช้ที่มอบหมายงานนี้
        return userList
    except:
        raise Exception(f"Error querying task members for taskId: {taskId}")

def queryAllTaskMemberMapperByUserId(userId, isRelated=True):
    dbSession = getDBSession()
    clause = "WHERE assignTo=?"
    params = [userId]
    
    try:
        taskMemberMapper: list[Task] = dbSession.select(Task, clause, parameter=params, isRelated=isRelated)
        taskList: list[Task] = [i.id for i in taskMemberMapper]
        return taskList
    except:
        raise Exception(f"Error querying task members for userId: {userId}")

def queryTaskByTaskId(taskId, isRelated=False, hasChildren=False):
    dbSession = getDBSession()
    try:
        taskList: list[Task] = dbSession.select(Task, "WHERE id=?", parameter=[taskId], isRelated=isRelated, hasChildren=hasChildren)
        return taskList
    except:
        raise Exception(f"Error querying task by taskId: {taskId}")

def getTask(getAll=False, getIndex=0, taskId=None, diagnosingCaseId=None, phaseId=None, assignTo=None ,
            shouldExist=True, errorMessage=None):
    if taskId:
        taskList: list[Task] = queryTaskByTaskId(taskId)
    elif diagnosingCaseId:
        taskList: list[Task] = queryAllTaskByDiagnosingCaseId(diagnosingCaseId)
    elif phaseId:
        taskList: list[Task] = queryAllTaskByPhaseId(phaseId)
    elif assignTo:
        taskList: list[Task] = queryAllTaskByAssignTo(assignTo)
    
    elif getAll:
        taskList: list[Task] = queryAllTask()
    else:
        raise Exception("Please provide either taskId or diagnosingCaseId or phaseId or assignTo(or getAll=True)")
    
    taskFound = bool(taskList)
    
    if shouldExist and not taskFound:
        raise Exception(errorMessage if errorMessage else 'Task not found')
    elif not shouldExist and taskFound:
        raise Exception(errorMessage if errorMessage else 'Task already exists')
    
    return taskList if getAll else taskList[getIndex] if taskFound else None

def getTaskMemberMapper(getAll=False, getIndex=0, taskId=None, userId=None,
                         shouldExist=True, errorMessage=None):
    if taskId and userId:
        taskMemberMapperList: list[Task] = queryTaskMemberMapper(taskId, userId)
    elif taskId:
        taskMemberMapperList: list[Task] = queryAllTaskMemberMapperByTaskId(taskId)
    elif userId:
        taskMemberMapperList: list[Task] = queryAllTaskMemberMapperByUserId(userId)
    else:
        raise Exception("Please provide taskId or userId")
    
    taskMemberMapperFound = bool(taskMemberMapperList)
    
    if shouldExist and not taskMemberMapperFound:
        raise Exception(errorMessage if errorMessage else 'TaskMemberMapper not found')
    elif not shouldExist and taskMemberMapperFound:
        raise Exception(errorMessage if errorMessage else 'TaskMemberMapper already exists')
    
    return taskMemberMapperList if getAll else taskMemberMapperList[getIndex] if taskMemberMapperFound else None

# endregion
#################################################

@route("/task/getAllTask", methods=["POST"])
def getAllTask(role=[TECHNICIAN, DOCTOR, ADMIN]):
    try:
        checkPermission(expectedRole=role)
        taskList = getTask(getAll=True)  # ดึงข้อมูล Task ทั้งหมด
        return [task.toDict() for task in taskList]
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

@route("/task/getAllTaskByPhaseId", methods=["POST"])
def getAllTaskByPhaseId(role=[TECHNICIAN, ADMIN]):
    try:
        checkPermission(expectedRole=role)
        data = request.get_json()
        phaseId = validateInput(data, "phaseId", int)
        taskList = getTask(phaseId=phaseId, getAll=True)  # ดึง Task ที่เกี่ยวข้องกับ phaseId
        return [task.toDict() for task in taskList]
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

@route("/task/getAllTaskByDiagnosingCaseId", methods=["POST"])
def getAllTaskByDiagnosingCaseId(role=[TECHNICIAN, ADMIN]):
    try:
        checkPermission(expectedRole=role)
        data = request.get_json()
        diagnosingCaseId = validateInput(data, "diagnosingCaseId", int)
        taskList = getTask(diagnosingCaseId=diagnosingCaseId, getAll=True)  # ดึง Task โดยใช้ diagnosingCaseId
        return [task.toDict() for task in taskList]
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

@route("/task/getAllTaskByAssignTo", methods=["POST"])
def getAllTaskByAssignTo(role=[TECHNICIAN, ADMIN]):
    try:
        checkPermission(expectedRole=role)
        data = request.get_json()
        assignTo = validateInput(data, "assignTo", int)
        taskList = getTask(assignTo=assignTo, getAll=True)  # ดึง Task โดยใช้ diagnosingCaseId
        return [task.toDict() for task in taskList]
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}



@route("/task/createTask", methods=["POST"])
def createTask(role=[TECHNICIAN, ADMIN]):
    try:
        checkPermission(expectedRole=role)
        data = request.get_json()
        task = Task().fromDict(data)  # สร้าง Task จากข้อมูลที่ส่งมา
        task.validate()

        dbSession = getDBSession()
        dbSession.insert(task)  # บันทึก Task ลงในฐานข้อมูล
        return {'isSuccess': True, 'message': 'Task created successfully!', 'task': task.toDict()}
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

@route("/task/editTask", methods=["POST"])
def editTask(role=[TECHNICIAN, ADMIN]):
    try:
        checkPermission(expectedRole=role)
        data = request.get_json()
        taskId = validateInput(data, "id", int)
        task = getTask(taskId=taskId)  # ดึง Task ที่ต้องการแก้ไข
        task.fromDict(data)  # อัปเดตข้อมูล Task
        task.validate()

        dbSession = getDBSession()
        dbSession.update(task)  # อัปเดต Task ลงในฐานข้อมูล
        return {'isSuccess': True, 'message': 'Task updated successfully!'}
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

@route("/task/delete/<int:id>", methods=["POST"])
def deleteTask(id, role=[TECHNICIAN, ADMIN]):
    try:
        checkPermission(expectedRole=role)
        task = getTask(taskId=id)  # ดึง Task ที่ต้องการลบ
        dbSession = getDBSession()

        dbSession.drop(task)  # ลบ Task จากฐานข้อมูล
        return {'isSuccess': True, 'message': 'Task deleted successfully!'}
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}