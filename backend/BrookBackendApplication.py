from flask import Flask, request
from brook.model.User import User
from brook.util.DatabaseUtil import getDBSession


app = Flask(__name__)

@app.route("/")
def hello_world():
	return "<p>Hello, World!!!</p>"

@app.route("/login", methods=['GET'])
def handleLogin():
	userName = request.args['userName']
	loginSuccess = True
	if loginSuccess :
		return {'isSuccess': True}
	else:
		return {'isSuccess': False, "message" : "Something was wrong"}
	
@app.route("/getUser")
def getUser():
	session = getDBSession()
	userList: list[User] = session.select(User, "")
	return [i.toDict() for i in userList]

@app.route('/handleData', methods=['POST'])
def handleData():
	data = request.get_json()
	print(data)
	return {'isSuccess': True}

@app.route('/getData', methods=['POST'])
def getData():
	return [{"name": "Kittipong"}]