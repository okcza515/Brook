from flask import Flask, request, session
from flask_session import Session
from model.User import User
from model.Project import Project
from model.DiagnosingCase import DiagnosingCase
from model.Task import Task
from flask import send_file, jsonify
import json

from util.DatabaseUtil import getDBSession
from xerial.DateTimeColumn import DateTimeColumn
from util.Router import route

@route("/getAllTasks")                        
def getTask(self):
    session = getDBSession()
    taskList: list[Task] = self.session.select(Task, "")
    return [i.toDict() for i in taskList]

#DATA_FILE = "/home/kalamapraw/Brook/frontend/brook/public/test.json"
DATA_FILE = "/home/phonlakit/Brook/backend/test.json"

@route("/sampledata")
def sampledata():
    return send_file(DATA_FILE, mimetype='application/json')

def read_json_file():
    with open(DATA_FILE, 'r') as file:
        return json.load(file)
    
def write_json_file(data):
    with open(DATA_FILE, 'w') as file:
        json.dump(data, file, indent=4)

@route('/delete_task/<projectname>', methods=['DELETE'])
def delete_task(projectname):
    tasks = read_json_file()

    updated_tasks = [task for task in tasks if task['name'] != projectname]

    write_json_file(updated_tasks)

    return jsonify({"message": "Task deleted successfully"}), 200