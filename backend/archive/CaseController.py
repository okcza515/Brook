from brook.controller.CaseHandler import CaseHandler
from brook.util.Router import route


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