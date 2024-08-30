<<<<<<< HEAD
from flask import Flask
#from brook.model.User import User
#from brook.util.DatabaseUtil import getDBSession
=======
from flask import Flask, request
from brook.model.User import User
from brook.util.DatabaseUtil import getDBSession
>>>>>>> b5b25e860a771458177385b4caae1fbbc2c328a0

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

@app.route("/getUser")
def getUser():
	session = getDBSession()
	userList: list[User] = session.select(User, "")
	return [i.toDict() for i in userList]
