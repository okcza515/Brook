from flask import Flask, request, session
from flask_session import Session
from brook.model.DiagnosingCase import DiagnosingCase
from brook.model.Project import Project
from brook.util.DatabaseUtil import getDBSession
from brook.util.Router import route

# test already 1076 paramet !pass
@route("/case/getAllCase") 
def getAllCase():
    session = getDBSession()
    caseList: list[DiagnosingCase] = session.select(DiagnosingCase, "")
    return [i.toDict() for i in caseList]
          
@route("/case/getCaseByUserID")
def getCaseByUserID():
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    userIdInput = int(data.get('userID', None))
        
    # get cases that the user has responsible for(which is doctor's case)
    clause = "WHERE doctor_userID=?"
    params = [userIdInput]
    print(f"Executing query to check for case of the user(doctor): {userIdInput}")
    caseList: list[DiagnosingCase] = session.select(DiagnosingCase, clause, parameter=params, isRelated=True)
    return [i.toDict() for i in caseList]

@route("/case/getCaseByPatientID")
def getCaseByPatientID():
    session = getDBSession()
    #list all project of the patientID
    clause = "WHERE patientID=?"
    params = [request.get_json().get('patientID', None)]
    print(f"Executing query to check for project of the patientID: {params}")

    projectList: list[DiagnosingCase] = session.select(DiagnosingCase, clause, parameter=params)
    return [i.toDict() for i in projectList]


def getCaseByID_backend(caseID):
    session = getDBSession()
    print(f"Executing query to check for case: {caseID}")
    existing_case: list[DiagnosingCase] = session.select(DiagnosingCase, "WHERE id =?", parameter=[caseID])
    print(f"Query result for {caseID}: {existing_case}")
    return existing_case

# test already 1076 paramet !pass
@route("/case/getCaseByID", methods=["POST"])
def getCaseByID_frontend():
    data = request.get_json()  # Parse the incoming JSON data
    caseIDInput = int(data.get('caseID', None))
    existing_case = getCaseByID_backend(caseIDInput)
    return [i.toDict() for i in existing_case]
    
# test already 1076 paramet !pass
@route("/case/createCase", methods=["POST"])
def createCase():
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    # projectIdInput = int(data.get('projectID', None))
    diagnosisDescriptionInput = data.get('diagnosisDescription', None)
    priorityInput = int(data.get('priority', None))
    doctor_userID_Input = int(data.get('doctor_userID', None))
    patientID_Input = int(data.get('patientID', None))

    print(f"get form: {patientID_Input} {diagnosisDescriptionInput} {priorityInput} {doctor_userID_Input}")

    new_case = DiagnosingCase().fromDict({
        # "projectID": projectIdInput,
        "diagnosisDescription": diagnosisDescriptionInput,
        "priority": priorityInput,
        "doctor_userID": doctor_userID_Input,
        "patientID": patientID_Input
        })
    if (session.insert(new_case)):  # Checks if the inserting is success
        return{'isSuccess': True, 'message': 'Create case successfully!'}
    else:
        return {'isSuccess': False, 'message': 'Create case failed!'}

# test already 1076 paramet !pass
@route("/case/editCase", methods=["POST"])
def editCase():
    #edit details of the case, but not the member
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    caseIdInput = int(data.get('caseID', None))
    diagnosisDescriptionInput = data.get('diagnosisDescription', None)
    priorityInput = int(data.get('priority', None))
    statusInput = int(data.get('status', None))
    doctor_userID_Input = int(data.get('doctor_userID', None))
        
    print(f"get form: {caseIdInput} {diagnosisDescriptionInput} {priorityInput} {statusInput} {doctor_userID_Input}")
        
    caseToEdit = getCaseByID_backend(caseIdInput)
    # print(caseToEdit)
                
    if (caseToEdit == []):
        return {'isSuccess': False, 'message': 'The case doesnt exist for editing!'}
    else:
        caseToEdit[0].diagnosisDescription = diagnosisDescriptionInput
        caseToEdit[0].priority = priorityInput
        caseToEdit[0].status = statusInput
        caseToEdit[0].doctor_userID = doctor_userID_Input
            
        if(session.update(caseToEdit[0]) == None): #รอถาม อจ เรื่อง update
            return {'isSuccess': True, 'message': 'Edit case successful!'}
        else:
            return {'isSuccess': False, 'message': 'Edit case failed!'}

# test already 1076 paramet !not pass 
@route("/case/deleteCaseByID", methods=["DELETE"])
def deleteCaseByID():
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    caseIdInput = int(data.get('caseID', None))
        
    caseToDelete = getCaseByID_backend(caseIdInput)
    if (caseToDelete == []):
        return {'isSuccess': False, 'message': 'The case doesnt exist for deleting!'}
        
    #check if there is any project in this case, if there is, do not delete
    if session.drop(caseToDelete[0]):
        print(caseToDelete)
        return {'isSuccess': True, 'message': 'Delete Case successful!'}
    else:                        
        # if(session.drop(caseToDelete[0])): #No Response รอถาม อจ
        #     return{'isSuccess': True, 'message': 'Delete Case successful!'}
        # else:
        return {'isSuccess': False, 'message': 'Delete Case failed!'}
            


 