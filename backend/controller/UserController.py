from flask import Flask, request, session
from controller.Authentication import LoginHandler, RegisterHandler, UserHandler
from brook.model.User import User
from argon2.exceptions import VerifyMismatchError
#from controller.CaseHandler import CaseHandler
#from controller.ProjectHandler import ProjectHandler
from brook.util.Router import route
from brook.util.DatabaseUtil import getDBSession
from argon2 import PasswordHasher

@route("/")
def helloWorld():
    return "<p>This is backend homepage, nothing else!</p>"

@route("/user/login", methods=["POST"])
def login():
    session = getDBSession()
    ph = PasswordHasher()

    data = request.get_json()  # Parse the incoming JSON data
    userNameInput = data.get('userName', None)
    passwordInput = data.get('password', None)

    print(f"get form: {userNameInput} {passwordInput}")
        

    clause = "WHERE userName=?"
    params = [userNameInput]   
    user = session.select(User, clause, parameter=params, limit=1)
        
    # Verify
    if user:
        try:
            ph.verify(user[0].password, passwordInput)
            # session['user_id'] = user['id']
            # session['user_name'] = user['userName']
            return {'isSuccess': True, 'message': 'Login success!'} 
        except VerifyMismatchError:
            return {'isSuccess': False, 'message': 'Invalid username or password.'} # Wrong password
        
    return {'isSuccess': False, 'message': 'Invalid username or password.'}  # User not found

@route("/user/logout")
def logout():
    if(not session.get('user_id') or not session.get('user_name')):
        return {'isSuccess': False, 'message': 'Please logged in first'}
    session.pop('user_id', None)
    session.pop('user_name', None)
    return {'isSuccess': True, 'message': 'Logout successful!'}

def getUserByName_backend(userName):
    # checks if the username already exists
    session = getDBSession()
    clause = "WHERE userName=?"
    params = [userName]
    print(f"Executing query to check for user: {userName}")
    existing_user = session.select(User, clause, parameter=params, limit=1)
    print(f"Query result for {userName}: {existing_user}")
    
    return existing_user

@route("/user/getUserByName", methods=["POST"])
def getUserByName_frontend():    
    data = request.get_json()  # Parse the incoming JSON data
    userNameInput = data.get('userName', None)
    print(userNameInput)
    existing_user = getUserByName_backend(userNameInput)
    return existing_user

@route("/user/getAllUser")
def getAllUser():
    session = getDBSession()
    userList: list[User] = session.select(User, "")
    return [i.toDict() for i in userList]

@route("/user/register", methods=["POST"])
def register():
    session = getDBSession()
    ph = PasswordHasher()

    data = request.get_json()  # Parse the incoming JSON data
    userName = data.get('userName', None)
    password = data.get('password', None)
    email = data.get('email', None)
    firstName = data.get('firstName', None)
    lastName = data.get('lastName', None)

    print(f"get form: {userName} {password} {email}")
                
    # First check if the user already exists by calling the userExists method
    if getUserByName_backend(userName) != []:
        return {'isSuccess': False, 'message': 'Username already taken.'}
        
    hashed_password = ph.hash(password)
    new_user = User().fromDict({
        "firstName": firstName,
        "lastName": lastName,
        "userName": userName,          # Ensure that the keys match the model's attributes
        "password": hashed_password,
        "email": email
    })
    session.insert(new_user)  # Add new user to the session
                
    return{'isSuccess': True, 'message': 'Registration successful!'}

@route("/user/deleteUserByID", methods=["DELETE"])
def deleteUserByID():
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    userIdInput = int(data.get('userId', None))
    try:
        if userIdInput is not None:
            userId = int(userIdInput)  # to make sure if the sent form is actually sending int userId not string userId
            print(f"get form: {userId}")
        else:
            return {"error": "userId not provided"}   # Error if userId is missing
    except ValueError:
        return {"error": "Invalid userId. Must be an integer."}  # Error if conversion fails
                
    userToDelete = session.selectByID(User, ID= userId)
    print(f"userToDelete: {userToDelete}")
    session.drop(userToDelete)
    return{'isSuccess': True, 'message': 'Delete User successful!'}