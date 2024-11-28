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
import redis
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
def queryAllUser():
    dbSession = getDBSession()
    try:
        userList: list[User] = dbSession.select(User, "")
        return userList
    except:
        raise Exception

def queryUserByEmail(email, isRelated=False, hasChildren=False):
    dbSession = getDBSession()
    clause = "WHERE email=?"
    params = [email]
    try:
        userList: list[User] = dbSession.select(User, clause, parameter=params, limit=1, isRelated=isRelated, hasChildren=hasChildren)
        return userList
    except:
        return {"isSuccess": False, "message": "Select User failed(dbSession.select error)!"}
    
def queryUserByUserId(userId, isRelated=False, hasChildren=False):
    dbSession = getDBSession()
    clause = "WHERE id=?"
    params = [userId]
    try:
        userList: list[User] = dbSession.select(User, clause, parameter=params, limit=1, isRelated=isRelated, hasChildren=hasChildren)
        return userList
    except:
        return {"isSuccess": False, "message": "Select User failed(dbSession.select error)!"}

def queryUserByName(name, isRelated=False, hasChildren=False):
    dbSession = getDBSession()
    clause = "WHERE LOWER(firstName) LIKE ? OR LOWER(lastName) LIKE ?"
    params = [f"%{name.lower()}%", f"%{name.lower()}%"]

    try:
        userList: list[User] = dbSession.select(User, clause, parameter=params, isRelated=isRelated, hasChildren=hasChildren)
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
            raise Exception('Invalid token., seems like you did not verify otp yet')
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

def getUser(getAll = False, getIndex = 0, email =None, userId = None, name= None, shouldExist = True, errorMessage = None):
    if email:
        userList: list[User] = queryUserByEmail(email)
    elif userId:
        userList: list[User] = queryUserByUserId(userId)
    elif name:
        userList: list[User] = queryUserByName(name)
    elif getAll:
        userList: list[User] = queryAllUser()
    else:
        raise Exception("Please provide either email or userId or name (or getAll=True)")
    userFound = bool(userList)
    
    if shouldExist and not userFound:
        raise Exception(errorMessage if errorMessage else 'User not found')
    elif not shouldExist and userFound:
        if errorMessage:
            raise Exception(errorMessage if errorMessage else 'User already exist')
    
    return userList if getAll else userList[getIndex] if userFound else None

def checkPermission(allMustMatch=False, expectedUserId=None, expectedEmail=None, expectedRole=None, errorMessage=None):
    def validateSessionValue(sessionKey, expectedValue, message):
        sessionValue = session.get(sessionKey)
        if isinstance(expectedValue, list):
            if sessionValue not in expectedValue:
                return message
        elif sessionValue != expectedValue:
            return message
        return None

    defaultErrorMessages = {
        "userId": "You are not one of the expected users to perform this action.",
        "email": "You are not one of the owners of the email to perform this action.",
        "role": lambda roles: (
        f"You do not have the required role(s): "
        f"{', '.join(UserRole(role).name.lower() for role in (roles if isinstance(roles, list) else [roles]) if role is not None)}."
        )
    }
    
    errors = []

    if expectedUserId:
        error = validateSessionValue("userId", expectedUserId, errorMessage or defaultErrorMessages["userId"])
        if error:
            errors.append(error)
    if expectedEmail:
        error = validateSessionValue("email", expectedEmail, errorMessage or defaultErrorMessages["email"])
        if error:
            errors.append(error)
    if expectedRole:
        error = validateSessionValue("role", expectedRole, errorMessage or defaultErrorMessages["role"](expectedRole))
        if error:
            errors.append(error)

    if allMustMatch:
        if errors != []:
            raise Exception(errors)
    else:
        if len(errors) == (1 if expectedUserId else 0) + (1 if expectedEmail else 0) + (1 if expectedRole else 0):
            raise Exception(errors[0])
        
def cleanSession():
    session.clear()
    session.modified = True
        
    redisConnection = redis.StrictRedis()
    sessionKeys = redisConnection.keys("session:*")
    if sessionKeys: 
        redisConnection.delete(*sessionKeys)
##############################################
##############################################
# endregion
############################################

############################################
# region :functions that called by frontend

#############################################

@route("/user/login", methods=["POST"])
def login(role = [GUEST, None]):
    try:
        checkPermission(expectedRole=role, errorMessage="You are already logged in.")
        data = request.get_json()  
        email = validateInput(data, "email", str)
        user: User = getUser(email=email, errorMessage="Invalid email or password") #for security, error message shouldn't be "User not found"
        
        password = validateInput(data, "password", str)
        ph = PasswordHasher()
        ph.verify(user.password, password)
        
        session['userId'] = user.id
        session['email'] = user.email
        session['role'] = user.role
        session.modified = True
        return {'isSuccess': True, 'message': 'Login success!', 'userId': user.id, 'role': user.role} 

    except VerifyMismatchError:
        return {'isSuccess': False, 'message': 'Invalid email or password.'}
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
                    
#############################################

@route("/user/logout", methods=["POST"])
def logout(role = [TECHNICIAN, DOCTOR, ADMIN]):    
    try:
        checkPermission(expectedRole=role, errorMessage="You are not logged in.")
        cleanSession()
        return {'isSuccess': True, 'message': 'Logout successful!'}
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
#############################################

@route("/user/getUserByEmail", methods=["POST"])
def getUserByEmail():
    try:
        data = request.get_json() 
        email = validateInput(data, "email", str)
        checkPermission(expectedEmail=email, expectedRole=ADMIN, allMustMatch=False)
        user: User = getUser(email=email)
        return user.toDict()
    except Exception as e:
        return {'isSuccess': False, "message": str(e)}

#############################################

@route("/user/getAllUser", methods=["POST"])
def getAllUser(role = ADMIN):
    # if (not session.get('role') == role):
    #     return {'isSuccess': False, 'message': 'You are not admin to perform this action.'}

    dbSession = getDBSession()
    try:
        userList: list[User] = dbSession.select(User, "")
        data = [i.toDict() for i in userList]
        for item in data:
            if "password" in item:
                del item["password"]
        return  data
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}

#############################################

@route("/user/register", methods=["POST"])
def register(role = ADMIN):    
    try:
        # checkPermission(expectedRole=role)
        data = request.get_json()
        user: User = User().fromDict(data)
        user.validate()
        getUser(email=user.email, shouldExist=False, errorMessage="Email already taken")
        user.hashPassword()
        
        dbSession = getDBSession()
        dbSession.insert(user)
        return{'isSuccess': True, 'message': 'Registration successful!'}
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}

#############################################

@route("/user/sendOtp", methods=["POST"])
def sendOtp():
    try:
        data = request.get_json() 
        email = validateInput(data, "email", str)
        getUser(email=email)
        
        otp = generateOtp()
        otpExpiration = datetime.now() + timedelta(minutes=5)
        otpDict[email] = {'otp': otp, 'expiresAt': otpExpiration}
        
        sendOtpToEmail(email, otp)
        return {'isSuccess': True, 'message': 'A new OTP has been sent to your email.'}
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}

#############################################

@route("/user/verifyOtp", methods=["POST"])
def verifyOtp():
    try:
        data = request.get_json()
        email = validateInput(data, "email", str)
        otp = validateInput(data, "otp", str)
        getUser(email=email, errorMessage="Email not found")
        processOtpVerification(email, otp)
        return {'isSuccess': True, 'message': 'OTP verified successfully!'}
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}    

#############################################

@route("/user/resetPassword", methods=["POST"])
def resetPassword():
    try:
        data = request.get_json()
        email = validateInput(data, "email", str)
        user: User = getUser(email=email)
        
        checkIfOtpHasBeenVerified(email)
        
        password = validateInput(data, "password", str)
        user.password = password
        user.hashPassword()
        
        dbSession = getDBSession()
        dbSession.update(user)
        
        otpDict.pop(email, None)
        verifiedOtpDict.pop(email, None)
        session.pop('verifiedOtpToken', None)
        return {'isSuccess': True, 'message': 'Password reset successful!'}
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
#############################################

@route("/user/deleteUserByUserId", methods=["POST"])
def deleteUserByUserID(role = ADMIN):    
    try:
        checkPermission(expectedRole=role)
        data = request.get_json() 
        userId = validateInput(data, "userId", int)
        user: User = getUser(userId=userId)
        
        dbSession = getDBSession()
        if (user.assignedTask != []) or (user.isMemberOfCase != []):
            user.isDeleted = 1
            dbSession.update(user)
        else:
            dbSession.drop(user)
        return {'isSuccess': True, 'message': 'Delete user successfully!'}
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
    
    

#############################################

@route("/user/editOwnProfile", methods=["POST"])
def editOwnProfile():
    allowedKeys = ['userId', 'email', 'firstName', 'lastName', 'password']

    try:
        data = {key: value for key, value in request.get_json().items() if key in allowedKeys}
        userId = validateInput(data, "userId", int)
        checkPermission(expectedUserId=userId, expectedRole=ADMIN, allMustMatch=False)
        
        user: User = getUser(userId=userId)
        user.fromDict(data)
        user.validate()
        
        checkDuplicateEmail(user.email, userId)
        
        user.hashPassword()
        
        dbSession = getDBSession()
        dbSession.update(user)
        return{'isSuccess': True, 'message': 'Edit successful!'}
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
    
#############################################

@route("/user/editUser", methods=["POST"])
def editUser(role= ADMIN):    
    try:
        checkPermission(expectedRole=role)
        data = request.get_json() 
        userId = validateInput(data, "userId", int)
        user: User = getUser(userId=userId)
        user.fromDict(data)
        user.validate()
        checkDuplicateEmail(user.email, userId)
        user.hashPassword()
        
        dbSession = getDBSession()
        dbSession.update(user)
        return{'isSuccess': True, 'message': 'Edit successful!'}
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
    
#############################################

@route("/user/getUserByUserId", methods=["POST"])
def getUserByUserId():
    try:
        data = request.get_json()
        userId = validateInput(data, "userId", int)
        user: User = getUser(userId=userId).toDict()
        if "password" in user:
           del user["password"]
        return user
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}

#############################################

@route("/user/getUserByName", methods=["POST"])
def getUserByName():    
    try:
        data = request.get_json()
        name = validateInput(data, "name", str)
        user = getUser(name=name)
        return user.toDict()
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
    
###############################################

@route("/user/getAllRole", methods = ["POST"])
def getAllRole():
    return {role.name: role.value for role in UserRole}
#############################################

@route("/")
def test():
    ph = PasswordHasher()
    doctorpwd1 = "doctor"
    techpwd1 = "tech"
    doctorpwd2 = "doctor"
    techpwd2 = "tech"
    hasheddoctorpwd1 = ph.hash(doctorpwd1)
    hashedtechpwd1 = ph.hash(techpwd1)
    hasheddoctorpwd2 = ph.hash(doctorpwd2)
    hashedtechpwd2 = ph.hash(techpwd2)
    return 'doctorpwd1'+hasheddoctorpwd1+'techpwd1'+hashedtechpwd1+'doctorpwd2'+hasheddoctorpwd2+'techpwd2'+hashedtechpwd2    
#############################################
# endregion
#############################################