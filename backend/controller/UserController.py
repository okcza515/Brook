from flask import Flask, request, session, current_app as app
from brook.model.User import User
from argon2.exceptions import VerifyMismatchError
#from controller.CaseHandler import CaseHandler
#from controller.ProjectHandler import ProjectHandler
from brook.util.Router import route
from brook.util.DatabaseUtil import getDBSession
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from brook.util.Router import route
from brook.util.InputValidation import validateInput
from brook.model.UserRole import UserRole, GUEST, TECHNICIAN, DOCTOR, ADMIN
from datetime import datetime, timedelta
import random
import string
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
import secrets



otpDict = {} 
verifiedOtpDict = {}

#############################################
# region :functions that are not called by frontend but used at backend
def queryUserByEmail(email, isRelated=False, hasChildren=False):
    dbSession = getDBSession()
    clause = "WHERE email=?"
    params = [email]
    # print(f"Executing query to check for user: {email}")
    try:
        userList: list[User] = dbSession.select(User, clause, parameter=params, limit=1, isRelated=isRelated, hasChildren=hasChildren)
        # print(f"Query result for {email}: {userList}")
        return userList
    except:
        return {"isSuccess": False, "message": "Select User failed(dbSession.select error)!"}
    
def queryUserByUserId(userId, isRelated=False, hasChildren=False):
    dbSession = getDBSession()
    clause = "WHERE id=?"
    params = [userId]
    # print(f"Executing query to check for user: {userId}")
    try:
        userList: list[User] = dbSession.select(User, clause, parameter=params, limit=1, isRelated=isRelated, hasChildren=hasChildren)
        # print(f"Query result for {userId}: {userList}")
        return userList
    except:
        return {"isSuccess": False, "message": "Select User failed(dbSession.select error)!"}

def queryUserByName(name, isRelated=False, hasChildren=False):
    dbSession = getDBSession()
    clause = "WHERE LOWER(firstName) LIKE ? OR LOWER(lastName) LIKE ?"
    params = [f"%{name.lower()}%", f"%{name.lower()}%"]

    try:
        userList: list[User] = dbSession.select(User, clause, parameter=params, isRelated=isRelated, hasChildren=hasChildren)
        # print(params)
        # print(f"Query result for {name}: {userList}")
        return userList
    except:
        return {"isSuccess": False, "message": "Select User failed(dbSession.select error)!"}
    
def generateOtp():
    return ''.join(random.choices(string.digits, k=6))

def sendOtpToEmail(recipientEmail, otp):
    smtpServer = app.config['SMTP_SERVER']
    smtpPort = app.config['SMTP_PORT']
    senderEmail = app.config['APPLICAION_EMAIL']
    senderPassword = app.config['APPLICATION_PASSWORD']
    
    message = MIMEMultipart()
    message['From'] = senderEmail
    message['To'] = recipientEmail
    message['Subject'] = "Your OTP Code"
    message.attach(MIMEText(f"Your OTP code is {otp}. It is valid for 5 minutes.", 'plain'))

    with smtplib.SMTP(smtpServer, smtpPort) as server:
        server.starttls()
        server.login(senderEmail, senderPassword)
        server.sendmail(senderEmail, recipientEmail, message.as_string())
        
def processOtpVerification(email, otp):
    otpData = otpDict.get(email)
    if not otpData:
        raise Exception('OTP not found. Please request a new OTP.')
    if otpData['otp'] != otp:
        raise Exception('Invalid OTP.')
    if datetime.now() > otpData['expiresAt']:
        otpDict.pop(email, None)
        raise Exception('OTP has expired. Please request a new OTP.')
    token = secrets.token_urlsafe(32)
    verifiedOtpDict[email] = {'token': token, 'expiresAt': datetime.now() + timedelta(minutes=5)}
    session['verifiedOtpToken'] = token
    return True

def checkIfOtpHasBeenVerified(emailOfOtp):
    token = verifiedOtpDict.get(emailOfOtp)
    if token:
        if session.get('verifiedOtpToken') != token.get('token'):
            raise Exception('Invalid token.')
        if datetime.now() > token.get('expiresAt'):
            verifiedOtpDict.pop(emailOfOtp, None)
            session.pop('verifiedOtpToken', None)
            raise Exception('Token has expired. Please verify new otp.')
    else:
        raise Exception('Token not found. Please verify new otp.')

def checkDuplicateEmail(email, userId):
    dbSession = getDBSession()
    clause = "WHERE id!=? AND email=?"
    params = [userId, email]
    userList: list[User] = dbSession.select(User, clause, parameter=params)
    
    if userList:
        raise Exception('Email already exist.')

def getUser(getIndex = 0, email =None, userId = None, name= None, shouldExist = True, ErrorMessage = None):
    if(email):
        userList: list[User] = queryUserByEmail(email)
    elif(userId):
        userList: list[User] = queryUserByUserId(userId)
    elif(name):
        userList: list[User] = queryUserByName(name)
    else:
        raise Exception("Please provide either email or userId or name")
    userFound = bool(userList)
    
    if shouldExist and not userFound:
        if ErrorMessage:
            raise Exception(ErrorMessage)
        raise Exception('User not found')
    elif not shouldExist and userFound:
        if ErrorMessage:
            raise Exception(ErrorMessage)
        raise Exception('User already exist')
    
    return userList[getIndex] if userFound else None

def checkPermission(allMustMatch = False, expectedUserId=None, expectedEmail=None, expectedRole=None, ErrorMessage=None):
    Error = None
    if expectedUserId:
        userId = session.get('userId')
        if isinstance(expectedUserId, list):
            if userId not in expectedUserId:
                Error = ErrorMessage if ErrorMessage else 'You are not one of the expected users to perform this action.'
        else:
            if userId != expectedUserId:
                Error = ErrorMessage if ErrorMessage else 'You are not the user to perform this action.'

    elif expectedEmail:
        email = session.get('email')
        if isinstance(expectedEmail, list):
            if email not in expectedEmail:
                Error = ErrorMessage if ErrorMessage else 'You are not the owner of the email to perform this action.'
        else:
            if email != expectedEmail:
                Error = ErrorMessage if ErrorMessage else 'You are not the owner of the email to perform this action.'
            elif not allMustMatch:
                Error = None

    elif expectedRole:
        role = session.get('role')
        if isinstance(expectedRole, list):
            if role not in expectedRole:
                Error = ErrorMessage if ErrorMessage else f'You are not {UserRole(expectedRole).name.lower()} to perform this action.'
        else:
            if role != expectedRole:
                Error = ErrorMessage if ErrorMessage else f'You are not {UserRole(expectedRole).name.lower()} to perform this action.'
            elif not allMustMatch:
                Error = None

    if Error:
        raise Exception(Error)


##############################################
##############################################
# endregion
############################################

############################################
# region :functions that called by frontend

#############################################

@route("/user/login", methods=["POST"])
def login(role = [GUEST, None]):
    data = request.get_json()
    #print(f"get form: {data}")
       
    try:
        checkPermission(expectedRole=role, ErrorMessage="You are already logged in.")
        email = validateInput(data, "email", str)
        user: User = getUser(email=email, ErrorMessage="Invalid email or password") #for security, error message shouldn't be "User not found"
        
        password = validateInput(data, "password", str)
        ph = PasswordHasher()
        ph.verify(user.password, password)
    except VerifyMismatchError:
        return {'isSuccess': False, 'message': 'Invalid email or password.'}
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
                    
    session['userId'] = user.id
    session['email'] = user.email
    session['role'] = user.role
    return {'isSuccess': True, 'message': 'Login success!'} 
        
#############################################

@route("/user/logout", methods=["POST"])
def logout(role = [TECHNICIAN, DOCTOR, ADMIN]):    
    try:
        checkPermission(expectedRole=role, ErrorMessage="You are not logged in.")
        session.clear()
        return {'isSuccess': True, 'message': 'Logout successful!'}
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
#############################################

<<<<<<< HEAD
@route("/user/getUserByEmail")
def getUserByEmail():        
=======
ADMIN = 3
# NOTE 
# only admin can get user by email
@route("/user/getUserByEmail", role=ADMIN)
def getUserByEmailFrontend():    
    if (not session.get('role') == 3):
        return {'isSuccess': False, 'message': 'You are not admin to perform this action.'}
    
>>>>>>> 3b6fb4546f9c3ae83aeeb60dd8a3f54b0d515e2d
    data = request.get_json() 
    #print("get form: ", data)
        
    try:
        email = validateInput(data, "email", str)
        user: User = getUser(email=email)
    except Exception as e:
        return {'isSuccess': False, "message": str(e)}

    return user.toDict()

#############################################

@route("/user/getAllUser")
def getAllUser(role = ADMIN):
    if (not session.get('role') == role):
        return {'isSuccess': False, 'message': 'You are not admin to perform this action.'}
    
    dbSession = getDBSession()
    try:
        userList: list[User] = dbSession.select(User, "")
        return [i.toDict() for i in userList]
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}

#############################################

@route("/user/register", methods=["POST"])
def register(role = ADMIN):    
    dbSession = getDBSession()

    data = request.get_json()
    #print("get form: ", data)

    try:
        checkPermission(expectedRole=role)
        user: User = User().fromDict(data)
        user.validate()
        getUser(email=user.email, shouldExist=False, ErrorMessage="Email already taken")
        
        user.hashPassword()
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
        
    dbSession.insert(user)
    return{'isSuccess': True, 'message': 'Registration successful!'}

#############################################

@route("/user/sendOtp", methods=["POST"])
def sendOtp():
    data = request.get_json()
    #print(f"Received form data for sending OTP: {data}")
        
    try:
        email = validateInput(data, "email", str)
        getUser(email=email)
        
        otp = generateOtp()
        otpExpiration = datetime.now() + timedelta(minutes=5)
        otpDict[email] = {'otp': otp, 'expiresAt': otpExpiration}
        
        sendOtpToEmail(email, otp)
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}

    return {'isSuccess': True, 'message': 'A new OTP has been sent to your email.'}

#############################################

@route("/user/verifyOtp", methods=["POST"])
def verifyOtp():
    data = request.get_json()
    #print("Received form data for OTP verification: ", data)

    try:
        email = validateInput(data, "email", str)
        otp = validateInput(data, "otp", str)
        getUser(email=email, ErrorMessage="Email not found")
        processOtpVerification(email, otp)
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}    
    return {'isSuccess': True, 'message': 'OTP verified successfully!'}


#############################################

@route("/user/resetPassword", methods=["POST"])
def resetPassword():
    data = request.get_json()
    #print("get form:", data)
    
    try:
        email = validateInput(data, "email", str)
        password = validateInput(data, "password", str)
        
        user: User = getUser(email=email)
        
        checkIfOtpHasBeenVerified(email)
        user.password = password
        user.hashPassword()
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
        
    otpDict.pop(email, None)
    verifiedOtpDict.pop(email, None)
    session.pop('verifiedOtpToken', None)
    return {'isSuccess': True, 'message': 'Password reset successful!'}

#############################################

@route("/user/deleteUserByUserId", methods=["DELETE"])
def deleteUserByUserID(role = ADMIN):    
    dbSession = getDBSession()
    data = request.get_json() 
    #print("get form:", data)

    try:
        checkPermission(expectedRole=role)
        userId = validateInput(data, "userId", int)
        user: User = getUser(userId=userId)
        
        if (user.assignedTask != None) or (user.isMemberOfCase != None):
            user.isDeleted = 1
            dbSession.update(user)
        else:
            dbSession.delete(user)
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
    
    return {'isSuccess': True, 'message': 'Delete user successfully!'}

#############################################

@route("/user/editOwnProfile", methods=["POST"])
def editOwnProfile():
    dbSession = getDBSession()
    allowedKeys = ['userId', 'email', 'firstName', 'lastName', 'password']
    data = request.get_json()
    data = {key: value for key, value in data.items() if key in allowedKeys}
    #print("get form:", data)

    try:
        userId = validateInput(data, "userId", int)
        user: User = getUser(userId=userId)
        checkPermission(expectedUserId=userId)
        user.fromDict(data)
        user.validate()
        checkDuplicateEmail(user.email, userId)
        user.hashPassword()
        dbSession.update(user)
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
                
    return{'isSuccess': True, 'message': 'Edit successful!'}
#############################################

@route("/user/editUser", methods=["POST"])
def editUser(role= ADMIN):    
    dbSession = getDBSession()
    data = request.get_json() 
    #print("get form:", data)

    try:
        checkPermission(expectedRole=role)
        userId = validateInput(data, "userId", int)
        user: User = getUser(userId=userId)
        user.fromDict(data)
        user.validate()
        checkDuplicateEmail(user.email, userId)
        user.hashPassword()
        
        dbSession.update(user)
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
    return{'isSuccess': True, 'message': 'Edit successful!'}
    
#############################################

@route("/user/getUserByUserId")
def getUserByUserId():
    data = request.get_json() 
    #print("get form:", data)
    
    try:
        userId = validateInput(data, "userId", int)
        user: User = getUser(userId=userId)
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
    return user.toDict()

#############################################

# anyone that logged in can get user info by name
@route("/user/getUserByName")
def getUserByName():    
    data = request.get_json()
    #print("get form:", data)
    
    try:
        name = validateInput(data, "name", str)
        user = getUser(name=name)
        
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
    return user.toDict()

###############################################

@route("/user/getAllRole")
def getAllRole():
    return {role.name: role.value for role in UserRole}
#############################################
# endregion
#############################################