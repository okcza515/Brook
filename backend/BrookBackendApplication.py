from flask import Flask, request
from brook.model.User import User
from brook.util.DatabaseUtil import getDBSession
from faker import Faker

app = Flask(__name__)

@app.route("/")
def hello_world():
	return "<p>Hello, World!</p>"

@app.route("/login")
def handleLogin():
	data = request.form['userName']
	print(data)
	loginSuccess = True
	if loginSuccess :
		return {'isSuccess': True}
	else:
		return {'isSuccess': False, "message" : "Something was wrong"}

@app.route("/api/handleData", methods=['POST'])
def handleData():
	data = request.get_json()
	print(data)
	return {'isSuccess': True}, 200

@app.route("/api/getData", methods=['POST'])
def getData():
	result = []
	fake = Faker()
	for i in range(20):
		result.append({
			'name': fake.first_name(),
			'surname': fake.last_name(),
		})
	return  result

@app.route("/getUser")
def getUser():
	session = getDBSession()
	userList: list[User] = session.select(User, "")
	return [i.toDict() for i in userList]
