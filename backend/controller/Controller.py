from Authentication import LoginHandler, RegisterHandler, userHandler
from app_init import app

@app.route("/")
def showAllUser():
    check = userHandler()
    return check.getUser()

@app.route("/login", methods=["POST"])
def handleLogin():
    login_handler = LoginHandler()
    return login_handler.handle_login_request()

@app.route("/register", methods=["POST"])
def handleRegister():
    register_handler = RegisterHandler()
    return register_handler.handle_register_request()
