from flask import Flask, request
from brook.model.User import User
from brook.util.DatabaseUtil import getDBSession


app = Flask(__name__)

@app.route("/")
def hello_world():
	return "<p>Hello, World!</p>"

@app.route("/login", methods=["POST"])
def handleLogin():
    userName = request.form['userName']
    password = request.form['password']
    
    print(userName,password)
    
    session = getDBSession()
    
    clause = "WHERE loginname=? AND hashedpassword=?"
    params = [userName, password]

    user = session.select(User, clause, parameter= params, limit=1)
    print(user)

    if user:
        return {'isSuccess': True, 'message': 'Login success!'}
    else:
        return {'isSuccess': False, 'message': 'Invalid username or passwords.'}
	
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