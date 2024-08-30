from flask import Flask
#from brook.model.User import User
#from brook.util.DatabaseUtil import getDBSession

app = Flask(__name__)

@app.route("/")
def hello_world():
	return "<p>Hello, World!</p>"

@app.route("/getUser")
def getUser():
	session =getDBSession()
	userList: list[User] = session.select(User, "")
	return [i.toDict() for i in userList]
