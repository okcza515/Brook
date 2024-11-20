from brook.util.DatabaseUtil import getDBSession
from brook.model.User import User
import random
import string
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText


def getUserByEmailBackend(email):
    session = getDBSession()
    clause = "WHERE email=?"
    params = [email]
    # print(f"Executing query to check for user: {email}")
    userList = session.select(User, clause, parameter=params, limit=1)
    # print(f"Query result for {email}: {existing_user}")
    
    return userList

def getUserByUserIdBackend(id):
    session = getDBSession()
    clause = "WHERE id=?"
    params = [id]
    # print(f"Executing query to check for user: {email}")
    userList = session.select(User, clause, parameter=params, limit=1)
    # print(f"Query result for {email}: {existing_user}")
    
    return userList

def queryUser(name):
    session = getDBSession()
    clause = "WHERE LOWER(firstName) LIKE ? OR LOWER(lastName) LIKE ?"
    params = [f"%{name}%", f"%{name}%"]

    userList = session.select(User, clause, parameter=params)

    return userList


def generateOtp():
    return ''.join(random.choices(string.digits, k=6))

def sendOtpToEmail(recipient_email, otp):
    smtp_server = "smtp.gmail.com"
    smtp_port = 587
    sender_email = "brookemailsender@gmail.com"
    sender_password = "ndvk hvyo qgwn akrl"

    message = MIMEMultipart()
    message['From'] = sender_email
    message['To'] = recipient_email
    message['Subject'] = "Your OTP Code"
    message.attach(MIMEText(f"Your OTP code is {otp}. It is valid for 5 minutes.", 'plain'))

    with smtplib.SMTP(smtp_server, smtp_port) as server:
        server.starttls()
        server.login(sender_email, sender_password)
        server.sendmail(sender_email, recipient_email, message.as_string())
