from redis import StrictRedis
import os

class Config:
    SECRET_KEY = os.urandom(32)
    SESSION_TYPE = 'redis'
    SESSION_PERMANENT = False  
    SESSION_USE_SIGNER = True  
    SESSION_KEY_PREFIX = 'session:'  
    SESSION_REDIS = StrictRedis(host='localhost', port=6379, db=0)
