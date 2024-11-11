from brook.controller.Authentication import handleLoginRequest, handleRegisterRequest, logout, getUser, test_session, deleteUserByID
from brook.util.Router import route

@route("/")
def helloWorld():
    return "<p>This is backend homepage, nothing else!</p>"

@route("/getAllCase")
def handleGetAllCase():
    return CaseHandler().getAllCase()
@route("/user/login", methods=["POST"])
def handleLogin():
    return handleLoginRequest()

@route("/user/register", methods=["POST"])
def handleRegister():
    return handleRegisterRequest()

@route("/user/logout", methods=["POST"])
def handleLogout():
    return logout()

@route("/admin/getAllUser")
def handleShowAll():
    return getUser()

@route("/admin/deleteUserByID", methods=["DELETE"])
def handleDeleteUser():
    return deleteUserByID()

@route("/admin/session")
def testsession():
    return test_session()


