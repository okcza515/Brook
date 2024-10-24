from flask import Flask, request, session
from flask_session import Session
from brook.model.User import User
from brook.util.DatabaseUtil import getDBSession
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from App_init import app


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

    def handle_login_request(self):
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

    def user_exists(self, userName):
        # This method checks if the username already exists
        clause = "WHERE loginname=?"
        params = [userName]
        print(f"Executing query to check for user: {userName}")
        existing_user = self.session.select(User, clause, parameter=params, limit=1)
        print(f"Query result for {userName}: {existing_user}")
        
        return existing_user != []

    def register(self, userName, password, email):
        # First check if the user already exists by calling the user_exists method
        if self.user_exists(userName):
            return {'isSuccess': False, 'message': 'Username already taken.'}
        
        hashed_password = self.ph.hash(password)
        new_user = User().fromDict({
          "loginName": userName,          # Ensure that the keys match the model's attributes
          "hashedPassword": hashed_password,
          "email": email
        })
        self.session.insert(new_user)  # Add new user to the session
                
        return{'isSuccess': True, 'message': 'Registration successful!'}

    def handle_register_request(self):
        data = request.get_json()  # Parse the incoming JSON data
        userName = data.get('userName', None)
        password = data.get('password', None)
        email = data.get('email', None)

        print(f"get form: {userName} {password} {email}")
                
        return self.register(userName, password, email)


class userHandler:
    def __init__(self):
        self.session = getDBSession()
    def getUser(self):
        userList: list[User] = self.session.select(User, "")
        return [i.toDict() for i in userList]
    def delete_user_by_id(self, user_id):
        query = "DELETE FROM users WHERE id = ?"
        params = (user_id,)
        self.session.execute(query, params)
        self.session.commit()  # Commit the changes to the database
