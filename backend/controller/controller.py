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

@app.route("/showAllUser")
def handleShowAll():
    return UserHandler().getUser()

@app.route("/deleteUserByID", methods=["POST"])
def handleDeleteUser():
    return UserHandler().deleteUserByID()

@app.route("/showAllCase")
def handleShowAllCase():
    return CaseHandler().getAllCase()

@app.route("/getCaseByDoctor", methods=["POST"])
def handleGetCaseByDoctor():
    return CaseHandler().getCaseByDoctor()

@app.route("/getCaseByPatient", methods=["POST"])
def handleShowAllCase():
    return CaseHandler().getCaseByPatient()

@app.route("/createNewCase", methods=["POST"])
def handleCreateNewCase():
    return CaseHandler().handleCreateCaseRequest()

@app.route("/editCase", methods=["POST"])
def handleEditCase():
    return CaseHandler().handleEditCaseRequest()

@app.route("/deleteCaseByID", methods=["POST"])
def handleDeleteCase():
    return CaseHandler().handleDeleteCaseRequest()

@app.route("/showAllProject")
def handerShowAllProject():
    return ProjectHandler().getAllProject()

@app.route("/getProjectByDoctor", methods=["POST"])
def handleGetProjectByDoctor():
    return ProjectHandler().getProjectByDoctor()

@app.route("/createNewProject", methods=["POST"])
def handleCreateNewProject():
    return ProjectHandler().handleCreateProjectRequest()

@app.route("/editProject", methods=["POST"])
def handleEditProject():
    return ProjectHandler().handleEditProjectRequest()

@app.route("/deleteProjectByID", methods=["POST"])
def handleDeleteProject():
    return ProjectHandler().handleDeleteProjectRequest()

#add project member
@app.route("/addProjectMember", methods=["POST"])
def handleAddProjectMember():
    return ProjectHandler().addProjectMember()

#remove project member
@app.route("/removeProjectMember", methods=["POST"])
def handleRemoveProjectMember():
    return ProjectHandler().removeProjectMember()
