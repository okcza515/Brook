from brook.controller.ProjectHandler import ProjectHandler
from brook.util.Router import route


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