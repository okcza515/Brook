from redis import StrictRedis
import os

class Config:
    SECRET_KEY = os.urandom(32)
    SESSION_TYPE = 'redis'
    SESSION_PERMANENT = False  
    SESSION_USE_SIGNER = True  
    SESSION_KEY_PREFIX = 'session:'  
    SESSION_REDIS = StrictRedis(host='localhost', port=6379, db=0)

    SMTP_SERVER = "smtp.gmail.com"
    SMTP_PORT = 587
    APPLICAION_EMAIL = "brookemailsender@gmail.com"
    APPLICATION_PASSWORD = "ndvk hvyo qgwn akrl"
    UPLOAD_3D_FOLDER = "../venv/var"
