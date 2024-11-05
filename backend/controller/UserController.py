from brook.controller.Authentication import LoginHandler, RegisterHandler, UserHandler
from brook.controller.CaseHandler import CaseHandler
from brook.controller.ProjectHandler import ProjectHandler
from brook.controller.PatientHandler import PatientHandler
from brook.util.Router import route

@route("/")
def helloWorld():
    return "<p>This is backend homepage, nothing else!</p>"

@route("/user/login", methods=["POST"])
def handleLogin():
    return LoginHandler().handleLoginRequest()

@route("/register", methods=["POST"])
def handleRegister():
    return RegisterHandler().handleRegisterRequest()

@route("/getAllUser")
def handleShowAll():
    return UserHandler().getUser()

@route("/deleteUserByID", methods=["POST"])
def handleDeleteUser():
    return UserHandler().deleteUserByID()

@route("/getAllCase")
def handleGetAllCase():
    return CaseHandler().getAllCase()

@route("/getCaseByUserInCharge")
def handleGetCaseByUserInCharge():
    return CaseHandler().getCaseByUserInCharge()

@route("/getCaseByID", methods=["POST"])
def handleGetCaseByID():
    return CaseHandler().getCaseByID_frontend()

@route("/createCase", methods=["POST"])
def handleCreateCase():
    return CaseHandler().createCase()

@route("/editCase", methods=["POST"])
def handleEditCase():
    return CaseHandler().editCase()

@route("/deleteCase", methods=["POST"])
def handleDeleteCase(): 
    return CaseHandler().deleteCase()

@route("/getAllProject")
def handleGetAllProject():
    return ProjectHandler().getAllProject()

@route("/getProjectByID", methods=["POST"])
def handleGetProjectByID():
    return ProjectHandler().getProjectByID_frontend()

@route("/getProjectByCreatorID")
def handleGetProjectByCreatorID():
    return ProjectHandler().getProjectByCreatorID()

@route("/getProjectByPatientID")
def handleGetProjectByPatientID():
    return ProjectHandler().getProjectByPatientID()

@route("/getProjectByProjectName")
def handleGetProjectByProjectName():
    return ProjectHandler().getProjectByProjectName()

@route("/getProjectMember", methods=["POST"])
def handleGetProjectMember():
    return ProjectHandler().getProjectMember_frontend()

@route("/addProjectMember", methods=["POST"])
def handleAddProjectMember():
    return ProjectHandler().addProjectMember()

@route("/deleteProjectMember", methods=["POST"])
def handleDeleteProjectMember():
    return ProjectHandler().deleteProjectMember()

@route("/createProject", methods=["POST"])
def handleCreateProject():
    return ProjectHandler().createProject()

@route("/editProject", methods=["POST"])
def handleEditProject():
    return ProjectHandler().editProject()

@route("/deleteProject", methods=["POST"])
def handleDeleteProject():
    return ProjectHandler().deleteProject()

