from flask import Flask, request, session
from flask_session import Session
from brook.model.User import User
from brook.util.DatabaseUtil import getDBSession


app = Flask(__name__)
app.config["SESSION_PERMANENT"] = False
app.config["SESSION_TYPE"] = "filesystem"
Session(app)

@app.route("/")
def hello_world():
	print(session.get('userName', None))
	return "<p>Hello, World!</p>"

@app.route("/login", methods=["POST"])
def handleLogin():
<<<<<<< HEAD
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
=======
	userName = request.args['userName']
	print('Session', session.get('userName', None))
	print('User name', userName)
	session['userName'] = userName
	loginSuccess = True
	if loginSuccess :
		return {'isSuccess': True}
	else:
		return {'isSuccess': False, "message" : "Something was wrong"}
>>>>>>> d77d24d811b4ddefd6912d75726dacac330e5ff4
	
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