from flask import Flask
from flask_cors import CORS
<<<<<<< HEAD
from flask_session import Session
from brook.model.User import User
from brook.model.Doctor import Doctor
# from brook.model.Patient import Patient
from brook.model.DiagnosingCase import DiagnosingCase
from brook.util.DatabaseUtil import getDBSession
from faker import Faker
from datetime import datetime
from flask import Flask, jsonify
import json
from brook.model.Task import Task
=======
from brook.util.Router import loadController
>>>>>>> 7e0f2dfe093cc2cbf478701b32524ecbc97e13fa

app = Flask(__name__)
app.config["SESSION_PERMANENT"] = False
app.config["SESSION_TYPE"] = "filesystem"
CORS(app)
loadController(app)
