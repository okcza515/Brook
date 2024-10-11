from Authentication import LoginHandler, RegisterHandler, UserHandler
from App_init import app

@app.route("/")
def helloWorld():
    return "<p>Hello, World!</p>"

@app.route("/login", methods=["POST"])
def handleLogin():
    loginHandler = LoginHandler()
    return loginHandler.handleLoginRequest()

@app.route("/register", methods=["POST"])
def handleRegister():
    registerHandler = RegisterHandler()
    return registerHandler.handleRegisterRequest()

@app.route("/showAllUser")
def handerShowAll():
    showAllUserHandler = UserHandler()
    return showAllUserHandler.getUser()

@app.route("/register", methods=["POST"])
def handleDeleteUser():
    deleteUserHandler = UserHandler()
    return deleteUserHandler.deleteUserByID()