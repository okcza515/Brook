from flask import Flask, request, session
from brook.model.User import User
from brook.util.DatabaseUtil import getDBSession
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

class LoginHandler:
    def __init__(self):
        self.session = getDBSession()
        self.ph = PasswordHasher()

    def login(self, userName, password):
        clause = "WHERE loginname=?"
        params = [userName]
        
        user = self.session.select(User, clause, parameter=params, limit=1)
        
        # Verify
        if user:
            try:
                self.ph.verify(user[0].hashedPassword, password)
                return user 
            except VerifyMismatchError:
                return None # Wrong password
        
        return None  # User not found

    def handleLoginRequest(self):
        data = request.get_json()  # Parse the incoming JSON data
        userName = data.get('userName', None)
        password = data.get('password', None)

        print(f"get form: {userName} {password}")
        
        
        user = self.login(userName, password)
        
        if user:
            return {'isSuccess': True, 'message': 'Login success!'}
        else:
            return {'isSuccess': False, 'message': 'Invalid username or password.'}
        

class RegisterHandler:
    def __init__(self):
        self.session = getDBSession()
        self.ph = PasswordHasher() 

    def userExists(self, userName):
        # This method checks if the username already exists
        clause = "WHERE loginname=?"
        params = [userName]
        print(f"Executing query to check for user: {userName}")
        existing_user = self.session.select(User, clause, parameter=params, limit=1)
        print(f"Query result for {userName}: {existing_user}")
        
        return existing_user != []

    def register(self, userName, password, email):
        # First check if the user already exists by calling the userExists method
        if self.userExists(userName):
            return {'isSuccess': False, 'message': 'Username already taken.'}
        
        hashed_password = self.ph.hash(password)
        new_user = User().fromDict({
          "loginName": userName,          # Ensure that the keys match the model's attributes
          "hashedPassword": hashed_password,
          "email": email
        })
        self.session.insert(new_user)  # Add new user to the session
                
        return{'isSuccess': True, 'message': 'Registration successful!'}

    def handleRegisterRequest(self):
        data = request.get_json()  # Parse the incoming JSON data
        userName = data.get('userName', None)
        password = data.get('password', None)
        email = data.get('email', None)

        print(f"get form: {userName} {password} {email}")
                
        return self.register(userName, password, email)


class UserHandler:
    def __init__(self):
        self.session = getDBSession()
    def getUser(self):
        userList: list[User] = self.session.select(User, "")
        return [i.toDict() for i in userList]
    def deleteUserByID(self):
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
                
        userToDelete = self.session.selectByID(User, ID= userId)
        print(f"userToDelete: {userToDelete}")
        self.session.drop(userToDelete)
        return{'isSuccess': True, 'message': 'Delete User successful!'}



@route("/user/login", methods=["POST"])
def handleLogin():
    return LoginHandler().handleLoginRequest()

@route("/register", methods=["POST"])
def handleRegister():
    return RegisterHandler().handleRegisterRequest()

@route("/getAllUser")
def handleShowAll():
    return UserHandler().getUser()

@route("/deleteUserByID", methods=["POST"])
def handleDeleteUser():
    return UserHandler().deleteUserByID()
