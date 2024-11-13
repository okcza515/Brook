from flask import Flask, request, session
from flask_session import Session
from model.User import User
from model.Project import Project
from model.DiagnosingCase import DiagnosingCase
from model.Task import Task


from util.DatabaseUtil import getDBSession
from xerial.DateTimeColumn import DateTimeColumn

class TaskHandler:
    def __init__(self):
        self.session = getDBSession()
                        
    def getTask(self):
        taskList: list[Task] = self.session.select(Task, "")
        return [i.toDict() for i in taskList]
        
    