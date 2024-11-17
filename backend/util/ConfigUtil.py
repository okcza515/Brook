from redis import StrictRedis

class Config:
    SECRET_KEY = 'this_password_is_insecure_and_should_be_updated'
    SESSION_TYPE = 'redis'
    SESSION_PERMANENT = False  
    SESSION_USE_SIGNER = True  
    SESSION_KEY_PREFIX = 'session:'  
    SESSION_REDIS = StrictRedis(host='localhost', port=6379, db=0)
