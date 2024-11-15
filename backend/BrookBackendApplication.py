from flask import Flask
from flask_cors import CORS
from model.User import User
from model.Doctor import Doctor
from model.Patient import Patient
from model.DiagnosingCase import DiagnosingCase
from model.Task import Task
from util.DatabaseUtil import getDBSession
from faker import Faker
from datetime import datetime
from flask import Flask, jsonify
import json

from util.Router import loadController

app = Flask(__name__)
app.config["SESSION_PERMANENT"] = False
app.config["SESSION_TYPE"] = "filesystem"
CORS(app)
loadController(app)
