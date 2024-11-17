from flask import Flask, request, session
from brook.model.User import User
from brook.util.DatabaseUtil import getDBSession
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from brook.util.Router import route
import string
import smtplib
import random
from datetime import datetime, timedelta
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

@route("/user/login", methods=["POST"])
def login():
    db_session = getDBSession()
    ph = PasswordHasher()

    data = request.get_json()  # Parse the incoming JSON data
    userNameInput = data.get('userName', None)
    passwordInput = data.get('password', None)

    # for test
    print(f"get form: {userNameInput} {passwordInput}")
        

    clause = "WHERE userName=?"
    params = [userNameInput]   
    getUser = db_session.select(User, clause, parameter=params, limit=1)
    user = getUser[0]
        
    # Verify
    if user:
        try:
            ph.verify(user.password, passwordInput)
            session['userId'] = user.id
            session['userName'] = user.username
            return {'isSuccess': True, 'message': 'Login success!'} 
        except VerifyMismatchError:
            return {'isSuccess': False, 'message': 'Invalid username or password.'} # Wrong password
        
    return {'isSuccess': False, 'message': 'Invalid username or password.'}  # User not found

@route("/user/logout", methods=["POST"])
def logout():
    print(session.get('userId'))
    print(session.get('userName'))
    if(not session.get('userId') or not session.get('userName')):
        return {'isSuccess': False, 'message': 'Please logged in first'}
    session.pop('userId', None)
    session.pop('userName', None)
    return {'isSuccess': True, 'message': 'Logout successful!'}

def getUserByName_backend(userName):
    # checks if the username already exists
    db_session = getDBSession()
    clause = "WHERE userName=?"
    params = [userName]
    print(f"Executing query to check for user: {userName}")
    existing_user = db_session.select(User, clause, parameter=params, limit=1)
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
    db_session = getDBSession()
    userList: list[User] = db_session.select(User, "")
    return [i.toDict() for i in userList]

@route("/user/register", methods=["POST"])
def register():
    db_session = getDBSession()
    ph = PasswordHasher()

    data = request.get_json()  # Parse the incoming JSON data
    usernameInput = data.get('userName', None)
    passwordInput = data.get('password', None)
    emailInput = data.get('email', None)
    firstNameInput = data.get('firstName', None)
    lastNameInput = data.get('lastName', None)

    print(f"get form: {usernameInput} {passwordInput} {emailInput} {firstNameInput} {lastNameInput}")
                
    # First check if the user already exists by calling the userExists method
    if getUserByName_backend(usernameInput) != []:
        return {'isSuccess': False, 'message': 'Username already taken.'}
        
    hashed_password = ph.hash(passwordInput)
    new_user = User().fromDict({
        "firstName": firstNameInput,
        "lastName": lastNameInput,
        "username": usernameInput,          # Ensure that the keys match the model's attributes
        "password": hashed_password,
        "email": emailInput
    })
    db_session.insert(new_user)  # Add new user to the session
                
    return{'isSuccess': True, 'message': 'Registration successful!'}


#############################################
#####reset password and otp verification

otp_dict = {}  # Dictionary to store OTPs and timestamps

def generate_otp():
    """Generate a 6-digit OTP."""
    return ''.join(random.choices(string.digits, k=6))

def send_otp_email(recipient_email, otp):
    """Send the OTP to the user's email address."""
    # SMTP server settings
    smtp_server = "smtp.gmail.com"
    smtp_port = 587
    sender_email = "brookemailsender@gmail.com"
    sender_password = "ndvk hvyo qgwn akrl"

    # Set up the email message
    message = MIMEMultipart()
    message['From'] = sender_email
    message['To'] = recipient_email
    message['Subject'] = "Your OTP Code"
    message.attach(MIMEText(f"Your OTP code is {otp}. It is valid for 5 minutes.", 'plain'))

    # Send the email
    with smtplib.SMTP(smtp_server, smtp_port) as server:
        server.starttls()
        server.login(sender_email, sender_password)
        server.sendmail(sender_email, recipient_email, message.as_string())

@route("/user/send-otp", methods=["POST"])
def send_otp():
    data = request.get_json()
    userNameInput = data.get('userName', None)

    # Check if the user exists
    user = getUserByName_backend(userNameInput)
    if not user:
        return {'isSuccess': False, 'message': 'Username not found.'}
    
    # Generate a new OTP and expiration time
    otp = generate_otp()
    otp_expiration = datetime.now() + timedelta(minutes=5)  # Set expiration to 5 minutes from now
    otp_dict[userNameInput] = {'otp': otp, 'expires_at': otp_expiration}  # Overwrite any previous OTP
    
    user_email = user[0].email  # Assuming user has an 'email' attribute
    send_otp_email(user_email, otp)
    
    return {'isSuccess': True, 'message': 'A new OTP has been sent to your email.'}

@route("/user/reset-password", methods=["POST"])
def reset_password():
    db_session = getDBSession()
    ph = PasswordHasher()

    data = request.get_json()
    userNameInput = data.get('userName', None)
    passwordInput = data.get('password', None)
    otp_input = data.get('otp', None)

    print(f"Received form data: {userNameInput}, {passwordInput}, {otp_input}")

    # Check if the user exists
    user = getUserByName_backend(userNameInput)
    if not user:
        return {'isSuccess': False, 'message': 'Username not found.'}

    # Verify OTP and its expiration
    otp_data = otp_dict.get(userNameInput)
    if not otp_data:
        return {'isSuccess': False, 'message': 'OTP not found. Please request a new OTP.'}
    
    if str(otp_data['otp']) != str(otp_input):
        print(f"OTP mismatch: {otp_data['otp']} != {otp_input}")
        return {'isSuccess': False, 'message': 'Invalid OTP.'}
    
    if datetime.now() > otp_data['expires_at']:
        otp_dict.pop(userNameInput, None)  # Remove expired OTP
        return {'isSuccess': False, 'message': 'OTP has expired. Please request a new OTP.'}

    # Hash the new password and update the user
    hashed_password = ph.hash(passwordInput)
    userToUpdate = user[0]
    userToUpdate.password = hashed_password
    db_session.update(userToUpdate)

    # Clear the OTP after successful reset
    otp_dict.pop(userNameInput, None)
    
    return {'isSuccess': True, 'message': 'Password reset successful!'}


#############################################

@route("/user/deleteUserByID", methods=["DELETE"])
def deleteUserByID():
    db_session = getDBSession()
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
                
    userToDelete = db_session.selectByID(User, ID= userId)
    print(f"userToDelete: {userToDelete}")
    db_session.drop(userToDelete)
    return{'isSuccess': True, 'message': 'Delete User successful!'}