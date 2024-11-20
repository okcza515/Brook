from flask import Flask, request, session
from flask_session import Session
from brook.model.User import User
from brook.model.Phase import Phase
from brook.model.DiagnosingCase import DiagnosingCase
from brook.model.Task import Task
from brook.model.SubTask import SubTask
from brook.model.ListInSubTask import ListInSubTask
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

####################################################################################

# # Create a new task
# @route("/task/createTask", methods=["POST"])
# def createTask():
#     session = getDBSession()
#     data = request.get_json()  # Parse the incoming JSON data
#     taskIdInput = int(data.get('phaseId', None))
#     taskNameInput = data.get('taskName', None)
#     descriptionInput = data.get('description', None)
#     priorityInput = int(data.get('priority', None))
        
#     startDateTimeInput = DateTimeColumn().getNowString() # this data is not fetched from the input form, but created at the backend

        
#     print(f"get form: {taskIdInput} {taskNameInput} {descriptionInput} {priorityInput} {startDateTimeInput}")
                
#     new_phase = Phase().fromDict({
#         "caseID": taskIdInput,
#         "phaseName": taskNameInput,
#         "description": descriptionInput,
#         "priority": priorityInput,
#         "startDateTime": startDateTimeInput
#     })
                
#     if (session.insert(new_phase)):  # Checks if the inserting is success
#         return{'isSuccess': True, 'message': 'Create phase successfully!'}
#     else:
#         return {'isSuccess': False, 'message': 'Create phase failed!'}  

