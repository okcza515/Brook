from flask import Flask
from flask_cors import CORS
from brook.model.User import User
from brook.model.Doctor import Doctor
from brook.model.Patient import Patient
from brook.model.DiagnosingCase import DiagnosingCase
from brook.model.Task import Task
from brook.util.DatabaseUtil import getDBSession
from faker import Faker
from datetime import datetime
from flask import Flask, jsonify
import json

from brook.util.Router import loadController
from brook.util.ConfigUtil import Config
from flask_session import Session
from brook.util.FileConfig import FileConfig

app = Flask(__name__)

app.config.from_object(Config)
app.config.from_object(FileConfig)
Session(app)
CORS(app, supports_credentials=True)
loadController(app)
