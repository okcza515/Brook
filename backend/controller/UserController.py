from flask import Flask, request, session
from brook.model.User import User
from brook.util.DatabaseUtil import getDBSession
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from brook.util.Router import route
from datetime import datetime, timedelta
from brook.util.UserQuery import getUserByEmail_backend, getUserByUserId_backend, query_user, generate_otp, send_otp_email

otp_dict = {} 
otp_verified_users = set() 

#############################################

@route("/user/login", methods=["POST"])
def login():
    try:
        db_session = getDBSession()
        ph = PasswordHasher()

        data = request.get_json()
        emailInput = data.get('email', None)
        passwordInput = data.get('password', None)

        print(f"get form: {emailInput} {passwordInput}")
            
        clause = "WHERE email=?"
        params = [emailInput]   
        getUser = db_session.select(User, clause, parameter=params, limit=1)
        user = getUser[0]
            
        if user:
            try:
                ph.verify(user.password, passwordInput)
                session['userId'] = user.id
                session['email'] = user.email
                return {'isSuccess': True, 'message': 'Login success!'} 
            except VerifyMismatchError:
                return {'isSuccess': False, 'message': 'Invalid email or password.'}
            
        return {'isSuccess': False, 'message': 'Invalid email or password.'}
    except Exception as e:
        print(f"Error in login: {str(e)}")
        return {'isSuccess': False, 'message': 'An error occurred during login.'}

#############################################

@route("/user/logout", methods=["POST"])
def logout():
    try:
        # print(session.get('userId'))
        # print(session.get('email'))
        if(not session.get('userId') or not session.get('email')):
            return {'isSuccess': False, 'message': 'Please logged in first'}
            
        session.pop('userId', None)
        session.pop('email', None)
        return {'isSuccess': True, 'message': 'Logout successful!'}
    except Exception as e:
        print(f"Error in logout: {str(e)}")
        return {'isSuccess': False, 'message': 'An error occurred during logout.'}

#############################################

@route("/user/getUserByEmail", methods=["POST"])
def getUserByEmail_frontend():    
    try:
        data = request.get_json() 
        emailInput = data.get('email', None)
        print(emailInput)
        userList: list[User] = getUserByEmail_backend(emailInput)
        return [i.toDict() for i in userList]
    except Exception as e:
        print(f"Error in getUserByName_frontend: {str(e)}")
        return {'isSuccess': False, 'message': 'An error occurred while fetching user.'}

#############################################

@route("/user/getAllUser")
def getAllUser():
    try:
        db_session = getDBSession()
        userList: list[User] = db_session.select(User, "")
        return [i.toDict() for i in userList]
    except Exception as e:
        print(f"Error in getAllUser: {str(e)}")
        return {'isSuccess': False, 'message': 'An error occurred while fetching users.'}

#############################################

@route("/user/register", methods=["POST"])
def register():
    try:
        db_session = getDBSession()
        ph = PasswordHasher()

        data = request.get_json() 
        emailInput = data.get('email', None)
        passwordInput = data.get('password', None)
        firstNameInput = data.get('firstName', None)
        lastNameInput = data.get('lastName', None)

        print(f"get form: {emailInput} {passwordInput} {emailInput} {firstNameInput} {lastNameInput}")

        if getUserByEmail_backend(emailInput) != []:
            return {'isSuccess': False, 'message': 'email already taken.'}
            
        hashed_password = ph.hash(passwordInput)
        new_user = User().fromDict({
            "firstName": firstNameInput,
            "lastName": lastNameInput,
            "email": emailInput,     
            "password": hashed_password,
            "email": emailInput
        })
        db_session.insert(new_user)
                    
        return{'isSuccess': True, 'message': 'Registration successful!'}
    except Exception as e:
        print(f"Error in register: {str(e)}")
        return {'isSuccess': False, 'message': 'An error occurred during registration.'}

#############################################

@route("/user/send-otp", methods=["POST"])
def send_otp():
    try:
        data = request.get_json()
        emailInput = data.get('email', None)

        queryUser = getUserByEmail_backend(emailInput)
        user = queryUser[0]
        if not user:
            return {'isSuccess': False, 'message': 'email not found.'}
        
        otp = generate_otp()
        otp_expiration = datetime.now() + timedelta(minutes=5)
        otp_dict[user.email] = {'otp': otp, 'expires_at': otp_expiration}
        
        print(otp)

        user_email = user.email
        send_otp_email(user_email, otp)
        
        return {'isSuccess': True, 'message': 'A new OTP has been sent to your email.'}
    except Exception as e:
        print(f"Error in send_otp: {str(e)}")
        return {'isSuccess': False, 'message': 'An error occurred while sending OTP.'}

#############################################

@route("/user/verifyOtp", methods=["POST"])
def verify_otp():
    try:
        data = request.get_json()
        emailInput = data.get('email', None)
        otp_input = data.get('otp', None)

        print(f"Received form data for OTP verification: {emailInput}, {otp_input}")

        user = getUserByEmail_backend(emailInput)
        if not user:
            return {'isSuccess': False, 'message': 'email not found.'}

        otp_data = otp_dict.get(emailInput)
        if not otp_data:
            return {'isSuccess': False, 'message': 'OTP not found. Please request a new OTP.'}
        
        if str(otp_data['otp']) != str(otp_input):
            print(f"OTP mismatch: {otp_data['otp']} != {otp_input}")
            return {'isSuccess': False, 'message': 'Invalid OTP.'}
        print(otp_dict)
        if datetime.now() > otp_data['expires_at']:
            otp_dict.pop(emailInput, None)
            return {'isSuccess': False, 'message': 'OTP has expired. Please request a new OTP.'}

        otp_verified_users.add(emailInput)
        print(otp_verified_users)
        return {'isSuccess': True, 'message': 'OTP verified successfully! You may now reset your password.'}
    except Exception as e:
        print(f"Error in verify_otp: {str(e)}")
        return {'isSuccess': False, 'message': 'An error occurred during OTP verification.'}


#############################################

@route("/user/resetPassword", methods=["POST"])
def reset_password():
    db_session = getDBSession()
    ph = PasswordHasher()

    try:
        data = request.get_json()
        emailInput = data.get('email', None)
        passwordInput = data.get('password', None)

        print(f"Received form data for password reset: {emailInput}, {passwordInput}")

        user = getUserByEmail_backend(emailInput)
        if not user:
            return {'isSuccess': False, 'message': 'email not found.'}

        # Check if OTP was verified
        print(otp_verified_users)
        if emailInput not in otp_verified_users:
            return {'isSuccess': False, 'message': 'OTP verification required. Please verify OTP first.'}

        # Hash the new password and update the user
        hashed_password = ph.hash(passwordInput)
        userToUpdate = user[0]
        userToUpdate.password = hashed_password
        db_session.update(userToUpdate)

        # Clear the OTP and verification status after successful reset
        otp_dict.pop(emailInput, None)
        otp_verified_users.remove(emailInput)
        
        return {'isSuccess': True, 'message': 'Password reset successful!'}

    except Exception as e:
        return {'isSuccess': False, 'message': f'An error occurred: {str(e)}'}

#############################################

@route("/user/deleteUserByUserId", methods=["DELETE"])
def deleteUserByUserID():
    db_session = getDBSession()
    try:
        data = request.get_json() 
        userId = int(data.get('userId', None))
        if userId is not None:
            print(f"get form: {id}")
            userToDelete = db_session.selectByUserID(User, ID= userId)
            userToDelete[0].isDelete = 0
            db_session.update(userToDelete)
            return{'isSuccess': True, 'message': 'Delete User successful!'}
        else:
            return {"error": "userEmail not provided"} 
    except ValueError:
        return {"error": "Invalid userEmail. Must be an integer."} 
    except Exception as e:
        return {"isSuccess": False, 'message': f'An error occurred: {str(e)}'}

#############################################

@route("/user/edit", methods=["POST"])
def editUser():
    db_session = getDBSession()
    try:
        data = request.get_json() 
        emailInput = data.get('email', None)
        firstNameInput = data.get('firstName', None)
        lastNameInput = data.get('lastName', None)

        print(f"get form: {emailInput} {firstNameInput} {lastNameInput}")

        queryUser = getUserByEmail_backend(emailInput)
        if not queryUser:
            return {'isSuccess': False, 'message': 'Do not have this user.'}
        
        user = queryUser[0]
        user.email = emailInput
        user.firstName = firstNameInput
        user.lastName = lastNameInput

        db_session.update(user)
                    
        return{'isSuccess': True, 'message': 'Edit successful!'}
    
    except Exception as e:
        return {'isSuccess': False, 'message': f'An error occurred: {str(e)}'}

#############################################

@route("/user/getUserByUserId", methods=["POST"])
def getUserByUserId_frontend():    
    try:
        data = request.get_json() 
        userId = int(data.get('userId', None))
        print(userId)
        userList: list[User] = getUserByUserId_backend(userId)
        return [i.toDict() for i in userList]
    except ValueError:
        return {"error": "Invalid userId. Must be an integer."} 
    except Exception as e:
        return {'isSuccess': False, 'message': f'An error occurred: {str(e)}'}

#############################################

@route("/user/searchByName", methods=["POST"])
def searchByName():
    try:
        data = request.get_json()
        name = data.get('name', None)
        userList: list[User] = query_user(name)
        return [i.toDict() for i in userList]
    except Exception as e:
        return {'isSuccess': False, 'message': f'An error occurred: {str(e)}'}
