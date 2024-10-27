from Authentication import LoginHandler, RegisterHandler, UserHandler
from CaseHandler import CaseHandler
from ProjectHandler import ProjectHandler
from App_init import app

@app.route("/")
def helloWorld():
    return "<p>This is backend homepage, nothing else!</p>"

@app.route("/login", methods=["POST"])
def handleLogin():
    return LoginHandler().handleLoginRequest()

@app.route("/register", methods=["POST"])
def handleRegister():
    return RegisterHandler().handleRegisterRequest()

@app.route("/getAllUser")
def handleShowAll():
    return UserHandler().getUser()

@app.route("/deleteUserByID", methods=["POST"])
def handleDeleteUser():
    return UserHandler().deleteUserByID()

@app.route("/getAllCase")
def handleGetAllCase():
    return CaseHandler().getAllCase()

@app.route("/getCaseByUserInCharge")
def handleGetCaseByUserInCharge():
    return CaseHandler().getCaseByUserInCharge()

@app.route("/getCaseByID", methods=["POST"])
def handleGetCaseByID():
    return CaseHandler().getCaseByID_frontend()

@app.route("/createCase", methods=["POST"])
def handleCreateCase():
    return CaseHandler().createCase()

@app.route("/editCase", methods=["POST"])
def handleEditCase():
    return CaseHandler().editCase()

@app.route("/deleteCase", methods=["POST"])
def handleDeleteCase(): 
    return CaseHandler().deleteCase()

@app.route("/getAllProject")
def handleGetAllProject():
    return ProjectHandler().getAllProject()

@app.route("/getProjectByID", methods=["POST"])
def handleGetProjectByID():
    return ProjectHandler().getProjectByID_frontend()

@app.route("/getProjectByCreatorID")
def handleGetProjectByCreatorID():
    return ProjectHandler().getProjectByCreatorID()

@app.route("/getProjectByPatientID")
def handleGetProjectByPatientID():
    return ProjectHandler().getProjectByPatientID()

@app.route("/getProjectByProjectName")
def handleGetProjectByProjectName():
    return ProjectHandler().getProjectByProjectName()

@app.route("/getProjectMember", methods=["POST"])
def handleGetProjectMember():
    return ProjectHandler().getProjectMember_frontend()

@app.route("/addProjectMember", methods=["POST"])
def handleAddProjectMember():
    return ProjectHandler().addProjectMember()

@app.route("/deleteProjectMember", methods=["POST"])
def handleDeleteProjectMember():
    return ProjectHandler().deleteProjectMember()

@app.route("/createProject", methods=["POST"])
def handleCreateProject():
    return ProjectHandler().createProject()

@app.route("/editProject", methods=["POST"])
def handleEditProject():
    return ProjectHandler().editProject()

@app.route("/deleteProject", methods=["POST"])
def handleDeleteProject():
    return ProjectHandler().deleteProject()