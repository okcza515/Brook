from flask import Flask, request, session
from controller.Authentication import LoginHandler, RegisterHandler, UserHandler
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
# region :functions that are called by frontend but used at backend
def getUserByEmailBackend(email, isRelated=False, hasChildren=False):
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
    
def getUserByUserIdBackend(userId, isRelated=False, hasChildren=False):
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

def getUserByNameBackend(name, isRelated=False, hasChildren=False):
    dbSession = getDBSession()
    clause = "WHERE LOWER(firstName) LIKE ? OR LOWER(lastName) LIKE ?"
    params = [f"%{name.lower()}%", f"%{name.lower()}%"]

    try:
        userList: list[User] = dbSession.select(User, clause, parameter=params, isRelated=isRelated, hasChildren=hasChildren)
        print(params)
        print(f"Query result for {name}: {userList}")
        return userList
    except:
        return {"isSuccess": False, "message": "Select User failed(dbSession.select error)!"}

def generateOtp():
    return ''.join(random.choices(string.digits, k=6))

def sendOtpToEmail(recipientEmail, otp):
    smtpServer = "smtp.gmail.com"
    smtpPort = 587
    senderEmail = "brookemailsender@gmail.com"
    senderPassword = "ndvk hvyo qgwn akrl"

    message = MIMEMultipart()
    message['From'] = senderEmail
    message['To'] = recipientEmail
    message['Subject'] = "Your OTP Code"
    message.attach(MIMEText(f"Your OTP code is {otp}. It is valid for 5 minutes.", 'plain'))

    with smtplib.SMTP(smtpServer, smtpPort) as server:
        server.starttls()
        server.login(senderEmail, senderPassword)
        server.sendmail(senderEmail, recipientEmail, message.as_string())
##############################################
##############################################
# endregion
############################################

############################################
# region :functions that called by frontend

#############################################

# only able if you are the guest
@route("/user/login", methods=["POST"])
def login():
    if (session.get('userId') or session.get('email')):
        return {'isSuccess': False, 'message': 'You are already logged in.'}

    data = request.get_json()
    print(f"get form: {data}")
       
    # input validation
    try:
        email = validateInput(data, "email", str)
        password = validateInput(data, "password", str)
    except Exception as e:
        return {'isSuccess': False, 'message': f'Invalid input: {str(e)}'}
            
    getUserByEmailBackend(email)
    userList: list[User] = getUserByEmailBackend(email)

    # check if user exists
    if (userList == []):
        return {'isSuccess': False, 'message': 'Invalid email or password.'} 
        # actually message should be "User is not Exist" but for security we use the same message as "Invalid email or password"
        
    else:
        user = userList[0]
        try:
            ph = PasswordHasher()
            ph.verify(user.password, password)
            session['userId'] = user.id
            session['email'] = user.email
            session['role'] = user.role
            return {'isSuccess': True, 'message': 'Login success!'} 
        except VerifyMismatchError:
            return {'isSuccess': False, 'message': 'Invalid email or password.'}
        
#############################################

# only able if you logged in
@route("/user/logout", methods=["POST"])
def logout():
    # print(session.get('userId'))
    # print(session.get('email'))
    if(not session.get('userId') or not session.get('email')):
        return {'isSuccess': False, 'message': 'Please logged in first'}
    
    try:
        session.clear()
        return {'isSuccess': True, 'message': 'Logout successful!'}
    except Exception as e:
        return {'isSuccess': False, 'message': f'An error occurred: {str(e)}'}
#############################################

ADMIN = 3
# NOTE 
# only admin can get user by email
@route("/user/getUserByEmail", role=ADMIN)
def getUserByEmailFrontend():    
    if (not session.get('role') == 3):
        return {'isSuccess': False, 'message': 'You are not admin to perform this action.'}
    
    data = request.get_json() 
    print("get form: ", data)
        
    # input validation
    try:
        email = validateInput(data, "email", str)
    except Exception as e:
        return {'isSuccess': False, "message": str(e)}

    userList: list[User] = getUserByEmailBackend(email)
    return userList[0].toDict()

#############################################

# only admin can get all users
@route("/user/getAllUser")
def getAllUser():
    if (not session.get('role') == 3):
        return {'isSuccess': False, 'message': 'You are not admin to perform this action.'}
    
    dbSession = getDBSession()
    try:
        userList: list[User] = dbSession.select(User, "")
        return [i.toDict() for i in userList]
    except Exception as e:
        print(f"Error in getAllUser: {str(e)}")
        return {'isSuccess': False, 'message': 'An error occurred while fetching users.'}

#############################################
# only able if you are the guest
@route("/user/register", methods=["POST"])
def register():
    if (session.get('userId') or session.get('email')):
        return {'isSuccess': False, 'message': 'You are already logged in.'}
    
    dbSession = getDBSession()
    ph = PasswordHasher()

    data = request.get_json() 
    print("get form: ", data)

    # input validation
    try:
        firstName = validateInput(data, "firstName", str, onlyAlphabet=True)
        lastName = validateInput(data, "lastName", str, onlyAlphabet=True)
        email = validateInput(data, "email", str)
        password = validateInput(data, "password", str)
    except Exception as e:
        return {'isSuccess': False, 'message': f'Invalid input: {str(e)}'}

    # check if email already exists
    if getUserByEmailBackend(email) != []:
        return {'isSuccess': False, 'message': 'email already taken.'}
    
    try:
        hashedPassword = ph.hash(password)
        user = User().fromDict({
                "firstName": firstName,
                "lastName": lastName,
                "email": email,     
                "password": hashedPassword,
                "email": email
        })
        dbSession.insert(user)
        return{'isSuccess': True, 'message': 'Registration successful!'}
    except:
        return {'isSuccess': False, 'message': 'Registration failed!'}
                    

#############################################

# only the user(himself) can send otp to their email
@route("/user/sendOtp", methods=["POST"])
def sendOtp():
    data = request.get_json()
    print(f"Received form data for sending OTP: {data}")
        
        # input validation
    try:
        email = validateInput(data, "email", str)
    except Exception as e:
        return {'isSuccess': False, 'message': f'Invalid input: {str(e)}'}

    
    userList: list[User] = getUserByEmailBackend(email)
    if userList == []:
        return {'isSuccess': False, 'message': 'user not found.'}
    user = userList[0]

    if session.get('userId') != user.id:
        return {'isSuccess': False, 'message': 'You are not the user to perform this action.'}
    
    try:    
        otp = generateOtp()
        otpExpiration = datetime.now() + timedelta(minutes=5)
        otpDict[email] = {'otp': otp, 'expiresAt': otpExpiration} # this also overwrite the old OTP
        print(otp)
    except:
        return {'isSuccess': False, 'message': f'An error occurred while generating OTP'}
    try:
        sendOtpToEmail(email, otp)
        return {'isSuccess': True, 'message': 'A new OTP has been sent to your email.'}
    except:
        return {'isSuccess': False, 'message': 'An error occurred while sending OTP'}

#############################################

# anyone can verify otp (if they have the number)
@route("/user/verifyOtp", methods=["POST"])
def verifyOtp():
    data = request.get_json()
    print("Received form data for OTP verification: ", data)

    # input validation
    try:
        email = validateInput(data, "email", str)
        otp = validateInput(data, "otp", str)
    except Exception as e:
        return {'isSuccess': False, 'message': f'Invalid input: {str(e)}'}
    
    userList: list[User] = getUserByEmailBackend(email)
    if userList == []:
        return {'isSuccess': False, 'message': 'email not found.'}

    otpData = otpDict.get(email)
    if not otpData:
        return {'isSuccess': False, 'message': 'OTP not found. Please request a new OTP.'}
        
    if str(otpData['otp']) != str(otp):
        print(f"OTP mismatch: {otpData['otp']} != {otp}")
        return {'isSuccess': False, 'message': 'Invalid OTP.'}
    print(otpDict)
    if datetime.now() > otpData['expiresAt']:
        otpDict.pop(email, None)
        return {'isSuccess': False, 'message': 'OTP has expired. Please request a new OTP.'}
    # generate verification token
    token = secrets.token_urlsafe(32)
    verifiedOtpDict[email] = {'token': token, 'expiresAt': datetime.now() + timedelta(minutes=5)}
    session['verifiedOtpToken'] = token
    
    # keep the returned token when user is verified
    return {'isSuccess': True, 'message': 'OTP verified successfully!'}


#############################################

# only the one who verified the otp correct can reset password
@route("/user/resetPassword", methods=["POST"])
def resetPassword():
    dbSession = getDBSession()
    ph = PasswordHasher()

    data = request.get_json()
    print("get form:", data)
    
    # input validation
    try:
        email = validateInput(data, "email", str)
        password = validateInput(data, "password", str)
    except Exception as e:
        return {'isSuccess': False, 'message': f'Invalid input: {str(e)}'}

    # if the otp has been verified, they should get the token    
    if verifiedOtpDict.get(email):
        if session.get('verifiedOtpToken') != verifiedOtpDict.get(email).get('token'):
            return {'isSuccess': False, 'message': 'Invalid token.'}
        if datetime.now() > verifiedOtpDict[email]['expiresAt']:
            verifiedOtpDict.pop(email, None)
            session.pop('verifiedOtpToken', None)
            return {'isSuccess': False, 'message': 'Token has expired. Please verify new otp.'}
    else:
        return {'isSuccess': False, 'message': 'Token not found. Please verify new otp.'}
    
    userList: list[User] = getUserByEmailBackend(email)  
    if (not userList):
        return {'isSuccess': False, 'message': 'user not found.'}
    user: User = userList[0]
    # Hash the new password and update the user
    hashedPassword = ph.hash(password)
    try:
        user.password = hashedPassword
        dbSession.update(user)
    except Exception as e:
        return {'isSuccess': False, 'message': f'An error occurred: {str(e)}'}
    # Clear the OTP and verification status after successful reset
    otpDict.pop(email, None)
    verifiedOtpDict.pop(email, None)
    session.pop('verifiedOtpToken', None)
        
    return {'isSuccess': True, 'message': 'Password reset successful!'}

#############################################

# delete user by userid which done by admin 
@route("/user/deleteUserByUserId", methods=["DELETE"])
def deleteUserByUserID():
    if (not session.get('role') == 3):
        return {'isSuccess': False, 'message': 'You are not admin to perform this action.'}
    
    dbSession = getDBSession()
    data = request.get_json() 
    print("get form:", data)

    # input validation
    try:
        userId = validateInput(data, "userId", int)
    except Exception as e:
        return {'isSuccess': False, 'message': f'Invalid input: {str(e)}'}

    userList: list[User] = getUserByUserIdBackend(userId, hasChildren=True)
    if userList == []:
        return {'isSuccess': False, 'message': 'Do not have this user.'}
    user = userList[0]
    try:
        # check if user has any assignTask or isMemberOfCase of any case
        if (user.assignedTask != None) or (user.isMemberOfCase != None):
            # soft delete the user, which means set isDeleted to 1
            user.isDeleted = 1
            dbSession.update(user)
        else:
            dbSession.delete(user)
    except Exception as e:
        return {'isSuccess': False, 'message': f'An error occurred: {str(e)}'}
    return {'isSuccess': True, 'message': 'Delete user successfully!'}

#############################################

# only THE user(himself) or admin can edit own user info  
@route("/user/editOwnProfile", methods=["POST"])
def editOwnProfile():
    dbSession = getDBSession()
    data = request.get_json() 
    print("get form:", data)

    # input validation
    try:
        userId = validateInput(data, "userId", int)
        email = validateInput(data, "email", str)
        firstName = validateInput(data, "firstName", str, onlyAlphabet=True)
        lastName = validateInput(data, "lastName", str, onlyAlphabet=True)
        password = validateInput(data, "password", str)
    except Exception as e:
        return {'isSuccess': False, 'message': f'Invalid input: {str(e)}'}

    userList: list[User] = getUserByUserIdBackend(userId)
    if userList == []:
        return {'isSuccess': False, 'message': 'Do not have this user.'}
    user = userList[0]
    
    if (not session.get('userId') == user.id):
        return {'isSuccess': False, 'message': 'You are not admin of THE user to perform this action'}
        
    try:
        user.email = email
        user.firstName = firstName
        user.lastName = lastName
        ph = PasswordHasher()
        hashedPassword = ph.hash(password)
        user.password = hashedPassword

        dbSession.update(user)
        return{'isSuccess': True, 'message': 'Edit successful!'}
    except:
        return {'isSuccess': False, 'message': 'Edit failed!'}            
#############################################

# only admin can edit user info
@route("/user/editUser", methods=["POST"])
def editUser():
    if (not session.get('role') == 3):
        return {'isSuccess': False, 'message': 'You are not admin to perform this action.'}
    
    dbSession = getDBSession()
    data = request.get_json() 
    print("get form:", data)

    # input validation
    try:
        userId = validateInput(data, "userId", int)
        email = validateInput(data, "email", str)
        firstName = validateInput(data, "firstName", str, onlyAlphabet=True)
        lastName = validateInput(data, "lastName", str, onlyAlphabet=True)
        password = validateInput(data, "password", str)
        role = validateInput(data, "role", int, valueRange=[0, 3])
        isDeleted = validateInput(data, "isDeleted", int, valueRange=[0, 1])
    except Exception as e:
        return {'isSuccess': False, 'message': f'Invalid input: {str(e)}'}

    userList: list[User] = getUserByUserIdBackend(userId)
    if userList == []:
        return {'isSuccess': False, 'message': 'User not found.'}
    
    if getUserByEmailBackend(email) != []:
        return {'isSuccess': False, 'message': 'email already taken.'}
        
    try:
        ph = PasswordHasher()
        hashedPassword = ph.hash(password)
        
        user = userList[0]
        user.email = email
        user.firstName = firstName
        user.lastName = lastName
        user.password = hashedPassword
        user.role = role
        user.isDeleted = isDeleted
        dbSession.update(user)
        return{'isSuccess': True, 'message': 'Edit successful!'}
    except Exception as e:
        return {'isSuccess': False, 'message': f'An error occurred: {str(e)}'}
    
#############################################

# anyone that logged in can get user info by id
@route("/user/getUserByUserId")
def getUserByUserIdFrontend():
    if (not session.get('userId')):
        return {'isSuccess': False, 'message': 'You are not logged in.'}
    data = request.get_json() 
    print("get form:", data)
    
    # input validation
    try:
        userId = validateInput(data, "userId", int)
    except Exception as e:
        return {'isSuccess': False, 'message': f'Invalid input: {str(e)}'}
    userList: list[User] = getUserByUserIdBackend(userId)
    return userList[0].toDict()

#############################################

# anyone that logged in can get user info by name
@route("/user/getUserByName")
def getUserByNameFrontend():
    if (not session.get('userId')):
        return {'isSuccess': False, 'message': 'You are not logged in.'}
    
    data = request.get_json()
    print("get form:", data)
    
    # input validation
    try:
        name = validateInput(data, "name", str)
    except Exception as e:
        return {'isSuccess': False, 'message': f'Invalid input: {str(e)}'}
    userList: list[User] = getUserByNameBackend(name)
    return userList[0].toDict()

#############################################
# endregion
#############################################