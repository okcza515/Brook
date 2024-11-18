from brook.util.DatabaseUtil import getDBSession
from brook.model.User import User
import random
import string
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText


def getUserByEmail_backend(email):
    db_session = getDBSession()
    clause = "WHERE email=?"
    params = [email]
    # print(f"Executing query to check for user: {email}")
    existing_user = db_session.select(User, clause, parameter=params, limit=1)
    # print(f"Query result for {email}: {existing_user}")
    
    return existing_user

def getUserByUserId_backend(id):
    db_session = getDBSession()
    clause = "WHERE id=?"
    params = [id]
    # print(f"Executing query to check for user: {email}")
    existing_user = db_session.select(User, clause, parameter=params, limit=1)
    # print(f"Query result for {email}: {existing_user}")
    
    return existing_user

def query_user(name):
    db_session = getDBSession()
    clause = "WHERE LOWER(firstName) LIKE ? OR LOWER(lastName) LIKE ?"
    params = [f"%{name}%", f"%{name}%"]

    existing_user = db_session.select(User, clause, parameter=params)

    return existing_user


def generate_otp():
    return ''.join(random.choices(string.digits, k=6))

def send_otp_email(recipient_email, otp):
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
