from flask import Flask, request, session
from flask_session import Session
from flask_cors import CORS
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

app = Flask(__name__)
app.config["SESSION_PERMANENT"] = False
app.config["SESSION_TYPE"] = "filesystem"
# Session(app)

CORS(app)

@app.route("/")
def hello_world():
	print(session.get('userName', None))
	return "<p>Hello, World!</p>"

@app.route("/login", methods=["POST"])
def handleLogin():
	userName = request.args['userName']
	print('Session', session.get('userName', None))
	print('User name', userName)
	session['userName'] = userName
	loginSuccess = True
	if loginSuccess :
		return {'isSuccess': True}
	else:
		return {'isSuccess': False, "message" : "Something was wrong"}
	
@app.route("/getUser")
def getUser():
	session = getDBSession()
	userList: list[User] = session.select(User, "WHERE loginName=? OR loginName=?", ['bow', 'brat'])

	user1 = User().fromDict({
		'loginName': 'bow',
		'email': 'k.piyawanno@gmail.com',
	})

	user2 = User().fromDict(request.get_json())
	session.insert(user1)
	session.insert(user2)

	for user in userList:
		user.loginName = 'anonymous'
		session.update(user)
	
	for user in userList:
		session.drop(user)

	return [i.toDict() for i in userList]

@app.route('/handleData', methods=['POST'])
def handleData():
	data = request.get_json()
	print(data)
	return {'isSuccess': True}

@app.route('/getData', methods=['POST'])
def getData():
	data = request.form.get('bla', None)
	return [{"name": "Kittipong"}]

@app.route('/insertCase', methods=['GET'])
def insertCase():
	fake = Faker()
	session = getDBSession()
	doctor = Doctor()
	doctor.uid = 1
	doctor.firstname = fake.first_name()
	doctor.lastname = fake.last_name()
	session.insert(doctor)

	patient = Patient()
	patient.firstname = fake.first_name()
	patient.lastname = fake.last_name()
	session.insert(patient)

	registeredCase = DiagnosingCase()
	registeredCase.doctor = doctor
	registeredCase.patient = patient
	registeredCase.startDate = datetime.today()
	registeredCase.description = fake.text()
	session.insert(registeredCase)

	return {
		'isSuccess': True,
		'id': registeredCase.id
	}

@app.route('/getCase/<id>', methods=['GET'])
def getCase(id):
	session = getDBSession()
	caseList: list[DiagnosingCase] = session.select(
		DiagnosingCase,
		'WHERE id=?',
		parameter=[int(id)],
		isRelated=True,
	)
	return [i.toDict() for i in caseList]

@app.route('/getPatient/<id>', methods=['GET'])
def getPatient(id):
	session = getDBSession()
	patientList: list[Patient] = session.select(
		Patient,
		'WHERE id=?',
		parameter=[int(id)],
		hasChildren=True,
	)
	patientList[0].sayHi()
	return [i.toDict() for i in patientList]

# add
@app.route("/testpage")
def testpage():
    # Open and load the JSON file
    with open("./samplejson/testdata.json", encoding="utf-8") as json_file:
        parsed_json = json.load(json_file)  # Fixed type here
    # Return the JSON data as a response
    return jsonify(parsed_json)

# create_task106
@app.route("/create_task", methods=['POST'])
def create_task():
	weekday = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
	with open("./samplejson/testdata.json", encoding="utf-8") as json_file:
		jsonData = json.load(json_file)
	data = request.get_json()
	currentDate = datetime.now().date()
	day,month,year = map(int, data['date'].split('/'))
	print(data)
	modifyDate = datetime(year,month,day).date() 
	differenceDay = (currentDate - modifyDate).days
	if differenceDay == 0:
		jsonData['tasks']['today'].append({
			"HP_Num": data['number'],
			"task": data['task'],
			"dueDate": "Today",
			"stage": data['stage'],
			"team": data['team'],
			"assignee": data['assignee'] 
		})
	elif differenceDay == -1:
		jsonData['tasks']['tomorrow'].append({
			"HP_Num": data['number'],
			"task": data['task'],
			"dueDate": "Tomorrow",
			"stage": data['stage'],
			"team": data['team'],
			"assignee": data['assignee'] 
		})
	elif differenceDay <= 7 and differenceDay > 0:
		jsonData['tasks']['thisWeek'].append({
			"HP_Num": data['number'],
			"task": data['task'],
			"dueDate": weekday[modifyDate.weekday()],
			"stage": data['stage'],
			"team": data['team'],
			"assignee": data['assignee'] 
		})
	else : 
		jsonData['tasks']['other'].append({
			"HP_Num": data['number'],
			"task": data['task'],
			"dueDate": weekday[modifyDate.weekday()],
			"stage": data['stage'],
			"team": data['team'],
			"assignee": data['assignee'] 
		})

	with open("./samplejson/testdata.json", encoding="utf-8", mode="w") as json_file:
		json.dump(jsonData, json_file, indent=4)

	return jsonify({"success": "Create task successfully"})

# Update_task106
@app.route("/update_task", methods=['POST'])
def update_task():

	with open("./samplejson/testdata.json", encoding="utf-8") as json_file:
		jsonData = json.load(json_file)

	data = request.get_json()
	HP_Num = data['number']
	date = data['date']
	typeDate = ""
	if date.lower() == "today" or date.lower() == "tomorrow":
		typeDate = date.capitalize()
	else :
		typeDate = "thisWeek"

	jsonData['tasks']['today'] = [tasks for tasks in jsonData['tasks']['today'] if tasks['HP_Num'] != HP_Num] 
	jsonData['tasks']['tomorrow'] = [tasks for tasks in jsonData['tasks']['tomorrow'] if tasks['HP_Num'] != HP_Num] 
	jsonData['tasks']['thisWeek'] = [tasks for tasks in jsonData['tasks']['thisWeek'] if tasks['HP_Num'] != HP_Num] 
	jsonData['tasks']['other'] = [tasks for tasks in jsonData['tasks']['other'] if tasks['HP_Num'] != HP_Num]

	jsonData['tasks'][typeDate if typeDate == "thisWeek" else date.lower()].append({
		"HP_Num": data['number'],
		"task": data['task'],
		"dueDate": date,
		"stage": data['stage'],
		"team": data['team'],
		"assignee": data['assignee']
	})

	with open("./samplejson/testdata.json", encoding="utf-8", mode="w") as json_file:
		json.dump(jsonData, json_file, indent=4)

	return jsonify({"success": "Update task successfully"})

# Delete_task106
@app.route("/delete_task", methods=['DELETE'])
def delete_task():

	with open("./samplejson/testdata.json", encoding="utf-8") as json_file:
		jsonData = json.load(json_file)

	HP_NUM = request.json.get('HP_NUM')
	jsonData['tasks']['today'] = [tasks for tasks in jsonData['tasks']['today'] if tasks['HP_Num'] != HP_NUM] 
	jsonData['tasks']['tomorrow'] = [tasks for tasks in jsonData['tasks']['tomorrow'] if tasks['HP_Num'] != HP_NUM] 
	jsonData['tasks']['thisWeek'] = [tasks for tasks in jsonData['tasks']['thisWeek'] if tasks['HP_Num'] != HP_NUM] 
	jsonData['tasks']['other'] = [tasks for tasks in jsonData['tasks']['other'] if tasks['HP_Num'] != HP_NUM] 

	with open("./samplejson/testdata.json", encoding="utf-8", mode="w") as json_file:
		json.dump(jsonData, json_file, indent=4)
		
	return jsonify({"success": "Delete task successfully"})
	
@app.route("/getTasks", methods=["GET"])
def getTasks():
    session = getDBSession()
    taskList = session.select(Task, isRelated=True)  # ดึงข้อมูล Task ทั้งหมด พร้อมข้อมูลที่เกี่ยวข้อง
    return jsonify([task.toDict() for task in taskList])# แปลงข้อมูล Task แต่ละรายการเป็น Dictionary แล้วส่งกลับในรูปแบบ JSON
