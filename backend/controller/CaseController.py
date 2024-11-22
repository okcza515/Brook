from flask import Flask, request, session
from flask_session import Session
from brook.model.DiagnosingCase import DiagnosingCase
from brook.model.DiagnosingCaseMember import DiagnosingCaseMember
from brook.model.User import User
from brook.model.Doctor import Doctor
from brook.model.Patient import Patient
from brook.model.Phase import Phase
from brook.model.Task import Task
from brook.util.DatabaseUtil import getDBSession
from brook.util.Router import route
from brook.util.InputValidation import validateInput
from brook.controller.UserController import getUserByUserIdBackend
from xerial.DateTimeColumn import DateTimeColumn
from datetime import datetime

#################################################
# region :function that are called by frontend but used in backend
def getAllCaseByUserIdBackend(userId, isRelated=True):
    dbSession = getDBSession()
    
    # get cases that the user has responsible for(which is the technician's cases)
    clause = "WHERE userId=?"
    params = [userId]
    print(f"Executing query to check for case of the user: {userId}")
    
    # find DiagnosingCaseMember in the system first
    try:
        caseList: list[DiagnosingCaseMember] = dbSession.select(DiagnosingCaseMember, clause, parameter=params, isRelated=isRelated)
        print("caseList query result: ", caseList)
    except:
        return {"isSuccess": False, "message": "Select User failed(dbSession.select error)!"}
    
    print("caseList query result:", caseList)
            
    #return list of DiagnosingCase Object
    # as the caseList is still DiagnosingCaseMember, we need to select only "caseId" column 
    # because DiagnosingCaseMember has some extra columns that we don't use it now (we just want the caseId column)
    # PL. although it is caseId column we get, but with isRelated= True, it will return a list of DiagnosingCase
    caseList: list[DiagnosingCase] = [i.caseId for i in caseList]

    return caseList
        
def getAllCaseMemberByCaseIdBackend(caseId, isRelated=True):
    dbSession = getDBSession()
    clause = "WHERE caseId=?"
    params = [caseId]
    print(f"Executing query to check for case: {caseId}")
    
    try:
        userList: list[DiagnosingCaseMember] = dbSession.select(DiagnosingCaseMember, clause, parameter=params, isRelated=isRelated)
        print(f"Query result for {caseId}: {userList}")
    except:
        return {"isSuccess": False, "message": "Select Case failed(dbSession.select error)!"}
    
    print("userList query result:", userList)
            
    #return list of DiagnosingCase Object
    # as the caseList is still DiagnosingCaseMember, we need to select only "userId" column 
    # because DiagnosingCaseMember has some extra columns that we don't use it now (we just want the userId column)
    # PL. although it is userId column we get, but with isRelated= True, it will return a list of User
    userList: list[User] = [i.userId for i in userList]

    return userList

def getCaseMemberMapper(caseId, userId):
    # get all task of a user in a case
    dbSession = getDBSession()
    clause = "WHERE caseId=? AND userId=?"
    params = [caseId, userId]
    print(f"Executing query to check for caseId: {caseId} and userId {userId}")
    
    try:
        mapperList: list[DiagnosingCaseMember] = dbSession.select(DiagnosingCaseMember, clause, parameter=params)
        print(f"Query result for {caseId} and {userId}: {mapperList}")
    except:
        return {"isSuccess": False, "message": "Select mapper failed(dbSession.select error)!"}
                
    return mapperList
    
def getCaseByCaseIdBackend(caseId, isRelated=False,hasChildren=False):
    dbSession = getDBSession()
    print(f"Executing query to check for case: {caseId}")
    
    try:
        caseList: list[DiagnosingCase] = dbSession.select(DiagnosingCase, "WHERE id =?", parameter=[caseId], isRelated=isRelated, hasChildren=hasChildren)
        print(f"Query result for {caseId}: {caseList}")
        return caseList
    except:
        return {"isSuccess": False, "message": "Select Case failed(dbSession.select error)!"}

# endregion
#################################################

###############################################
# region :functions that are called by frontend

#############################################

# only admin can get all cases
@route("/case/getAllCase") 
def getAllCase():
    if (not session.get("role")== 3):
        return {"isSuccess": False, "message": "You are not admin to perform this action!"}
    
    dbSession = getDBSession()
    try:
        caseList: list[DiagnosingCase] = dbSession.select(DiagnosingCase, "")
        return [i.toDict() for i in caseList]
    except:
        return {"isSuccess": False, "message": "Select Case failed(dbSession.select error)!"}

#############################################

# only admin and THE user can get all cases(of his)
@route("/case/getAllCaseByUserId")
def getAllCaseByUserIdFrontend():
    data = request.get_json()  # Parse the incoming JSON data
    print(f"get form: {data}")
    
    # input data validation
    try:
        userId = validateInput(data, "userId", int)
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}
    
    if (not session.get("userId")== userId) and (not session.get("role")== 3):
        return {"isSuccess": False, "message": "You are not admin of the user to perform this action!"}
    
    returnedData = getAllCaseByUserIdBackend(userId)
    print("what is returned: ", returnedData)
    if  (not isinstance(returnedData, list)):
        return returnedData # return {"isSuccess": False, "message": the message}
    caseList: list[DiagnosingCase] = returnedData
    return [i.toDict() for i in caseList]

#############################################        

# only admin and THE doctor can get all cases(of his)
@route("/case/getAllCaseByDoctorId")
def getAllCaseByDoctorId():
    dbSession = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    print(f"get form: {data}")
    
    # input data validation
    try:
        doctorId = validateInput(data, "doctorId", int)
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

    # get doctor from Doctor table which has foriegn key column of userId
    clause = "WHERE id=?"
    params = [doctorId]
    print(f"Executing query to check for doctor: {doctorId}")
    try:
        doctorList: list[Doctor] = dbSession.select(Doctor, clause, parameter=params)
        print(f"Query result for {doctorId}: {doctorList}")
    except:
        return {"isSuccess": False, "message": "Select Case failed(dbSession.select error)!"}
    
    if (doctorList == []):
        return {"isSuccess": False, "message": "No doctor found!"}
    if (not session.get("userId")== doctorList[0].userId) and (not session.get("role")== 3):
        return {"isSuccess": False, "message": "You are not the doctor or adimin to perform this action!"}
        
    # get cases of the doctor
    clause = "WHERE doctorId=?"
    params = [doctorId]
    print(f"Executing query to check for case of doctor: {doctorId}")
    try:
        caseList: list[DiagnosingCase] = dbSession.select(DiagnosingCase, clause, parameter=params)
        return [i.toDict() for i in caseList]
    except:
        return {"isSuccess": False, "message": "Select Case failed(dbSession.select error)!"}

#############################################

# only admin can get all cases
@route("/case/getAllCaseByPatientId")
def getAllCaseByPatientId():
    if (not session.get("role")== 3):
        return {"isSuccess": False, "message": "You are not admin to perform this action!"}
    
    dbSession = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    print(f"get form: {data}")
    
    # input data validation
    try:
        patientId = validateInput(data, "patientId", int)
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}
    
    if (not session.get("role")== 3):
        return {"isSuccess": False, "message": "You are not admin to perform this action!"}
    
    #list all cases of the patientId
    clause = "WHERE patientId=?"
    params = [patientId]
    print(f"Executing query to check for case of the patientId: {params}")
    
    try:
        caseList: list[DiagnosingCase] = dbSession.select(DiagnosingCase, clause, parameter=params)
        return [i.toDict() for i in caseList]
    except:
        return {"isSuccess": False, "message": "Select case failed(dbSession.select error)!"}

#############################################

# everyone expect guest(role = none) can get case by caseId
@route("/case/getCaseByCaseId")
def getCaseByCaseIdFrontend():
    if (session.get("role", None)== None):
        return {"isSuccess": False, "message": "You are not logged in to perform this action!"}
    
    data = request.get_json()  # Parse the incoming JSON data
    print(f"get form: {data}")
    
    # input data validation
    try:
        caseId = validateInput(data, "caseId", int)
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}
    
    returnedData = getCaseByCaseIdBackend(caseId)
    print("what is returned: ", returnedData)
    if (not isinstance(returnedData, list)):
        return returnedData # return {"isSuccess": False, "message": the message}
    caseList: list[DiagnosingCase] = returnedData
    return [i.toDict() for i in caseList]

#############################################

# only admin can create case
@route("/case/createCase", methods=["POST"])
def createCase():
    if (not session.get("role")== 3):
        return {"isSuccess": False, "message": "You are not admin to perform this action!"}
    
    dbSession = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    print(f"get form: {data}")
    
    # input data validation
    try:
        title = validateInput(data, "title", str)
        diagnosingDescription = validateInput(data, "diagnosingDescription", str)
        priority = validateInput(data, "priority", int, valueRange=(1, 4))
        doctorId = validateInput(data, "doctorId", int)
        patientId = validateInput(data, "patientId", int)
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}
    
    # check if doctor exists , in the future will use get function from other controller instead
    clause = "WHERE id=?"
    params = [doctorId]
    print(f"Executing query to check for doctor: {params}")
    doctorList = dbSession.select(Doctor, clause, parameter=params, limit=1)
    print(f"Query result for {params}: {doctorList}")
    if (doctorList == []):
        return {'isSuccess': False, 'message': 'The doctor doesnt exist!'}
    
    # check if patient exists , in the future will use get function from other controller instead
    clause = "WHERE id=?"
    params = [patientId]
    print(f"Executing query to check for patient: {params}")
    patientList = dbSession.select(Patient, clause, parameter=params, limit=1)
    print(f"Query result for {params}: {patientList}")
    if (patientList == []):
        return {'isSuccess': False, 'message': 'The patient doesnt exist!'}
    
    case = DiagnosingCase().fromDict({
        "title": title,
        "diagnosingDescription": diagnosingDescription,
        "priority": priority,
        "doctorId": doctorId,
        "patientId": patientId,
        "createdAt": datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        })
    if (dbSession.insert(case)):  # Checks if the inserting is success
        return{'isSuccess': True, 'message': 'Create case successfully!'}
    else:
        return {'isSuccess': False, 'message': 'Create case failed!'}

#############################################

# only admin can edit case  
@route("/case/editCase", methods=["POST"])
def editCase():
    if (not session.get("role")== 3):
        return {"isSuccess": False, "message": "You are not admin to perform this action!"}
    
    dbSession = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    
    print(f"get form: {data}")
    
    # input data validation
    try:
        caseId = validateInput(data, "caseId", int)
        title = validateInput(data, "title", str)
        diagnosingDescription = validateInput(data, "diagnosingDescription", str)
        priority = validateInput(data, "priority", int, valueRange=(0, 4))
        status = validateInput(data, "status", int, valueRange=(1, 3))
        doctorId = validateInput(data, "doctorId", int)
        patientId = validateInput(data, "patientId", int)
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

        
    # check if doctor exists , in the future will use get function from other controller instead
    clause = "WHERE id=?"
    params = [doctorId]
    print(f"Executing query to check for doctor: {params}")
    doctor = dbSession.select(Doctor, clause, parameter=params, limit=1)
    print(f"Query result for {params}: {doctor}")
    if (doctor == []):
        return {'isSuccess': False, 'message': 'The doctor doesnt exist!'}
    
    # check if patient exists , in the future will use get function from other controller instead
    clause = "WHERE id=?"
    params = [patientId]
    print(f"Executing query to check for patient: {params}")
    patient = dbSession.select(Patient, clause, parameter=params, limit=1)
    print(f"Query result for {params}: {patient}")
    if (patient == []):
        return {'isSuccess': False, 'message': 'The patient doesnt exist!'}
        
    returnedData = getCaseByCaseIdBackend(caseId)
    print("what is returned: ", returnedData)
    if (returnedData["isSuccess"] == False):
        return returnedData # return {"isSuccess": False, "message": the message}
    caseList: list[DiagnosingCase] = returnedData["caseList"]
                
    if (caseList == []):
        return {'isSuccess': False, 'message': 'The case doesnt exist for editing!'}
    else:
        case = caseList[0]
        case.title = title
        case.diagnosingDescription = diagnosingDescription
        case.priority = priority
        case.status = status
        case.doctorUserId = doctorId
        case.patientId = patientId
            
        try :
            dbSession.update(case)
            return {'isSuccess': True, 'message': 'Edit case successful!'}
        except :
            return {'isSuccess': False, 'message': 'Edit case failed(dbSession.update error)!'}

#############################################

# only admin can delete case
@route("/case/deleteCaseByCaseId", methods=["DELETE"])
def deleteCaseByCaseId():
    if (not session.get("role")== 3):
        return {"isSuccess": False, "message": "You are not admin to perform this action!"}
    
    dbSession = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    
    print(f"get form: {data}")
    
    # input data validation
    try:
        caseId = validateInput(data, "caseId", int)
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}        
    returnedData = getCaseByCaseIdBackend(caseId)
    print("what is returned: ", returnedData)
    if (not isinstance(returnedData, list)):
        return returnedData # return {"isSuccess": False, "message": the message}
    caseList: list[DiagnosingCase] = returnedData
    
    if (caseList == []):
        return {'isSuccess': False, 'message': 'The case doesnt exist for deleting!'}
    
    case = caseList[0]
    # check if the case if it has some phase inside    
    # if it has, soft delete the case, which means set status "isDeleted" to 1
    if (dbSession.select(Phase,"WHERE caseId= ?",parameter=[caseId]) != []):
        case.isDeleted = 1
        try :
            dbSession.update(case)
            return {'isSuccess': True, 'message': 'Delete Case successful!'}
        except :
            return {'isSuccess': False, 'message': 'Delete Case failed(dbSession.update error)!'}
    else:
    # if not, delete it right away
        try:
            dbSession.drop(case)
            return {'isSuccess': True, 'message': 'Delete Case successful!'}
        except:                        
            return {'isSuccess': False, 'message': 'Delete Case failed(dbSession.drop error)!'}
        
#############################################

# only admin can add case member
@route("/case/addCaseMember", methods=["POST"])
def addCaseMember():
    if (not session.get("role")== 3):
        return {"isSuccess": False, "message": "You are not admin to perform this action!"}
    
    dbSession = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    print(f"get form: {data}")
    
    # input data validation
    try:
        caseId = validateInput(data, "caseId", int)
        userId = validateInput(data, "userId", int)
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

    # check if the case exists
    returnedData = getCaseByCaseIdBackend(caseId)
    print("what is returned: ", returnedData)
    if (not isinstance(returnedData, list)):
        return returnedData # return {"isSuccess": False, "message": the message}
    caseList: list[DiagnosingCase] = returnedData["caseList"]

    if (caseList == []):
        return {'isSuccess': False, 'message': 'The case doesnt exist for adding member!'}
    
    else:
        try:
            # add case member, meaning to create a row of DiagnosingCaseMember (not DiagnosingCase!)
            member = DiagnosingCaseMember().fromDict({
                "caseId": caseId,
                "userId": userId
            })
            dbSession.insert(member)
            return {'isSuccess': True, 'message': 'Add case member successfully!'}
        except:
            return {'isSuccess': False, 'message': 'Add case member failed(dbSession.insert error)!'}
        
#############################################

# only admin can delete case member
@route("/case/deleteCaseMember", methods=["POST"])
def deleteCaseMember():
    if (not session.get("role")== 3):
        return {"isSuccess": False, "message": "You are not admin to perform this action!"}
    
    dbSession = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    print(f"get form: {data}")
    
    # input data validation
    try:
        caseId = validateInput(data, "caseId", int)
        userId = validateInput(data, "userId", int)
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

    # check if the the user is doing some task in this case
    returnedData = getCaseMemberMapper(caseId, userId)
    print("what is returned: ", returnedData)
    if (not isinstance(returnedData, list)):
        return returnedData # return {"isSuccess": False, "message": the message}
    mapperList: list[DiagnosingCaseMember] = returnedData
    
    
    if (mapperList == []):
        return {'isSuccess': False, 'message': 'The case member mapper doesnt exist for deleting!'}
    
    else:
        mapper = mapperList[0]
        taskList: list[Task] = mapper.tasks
        if (taskList == []):
            try:
                # the member is not doing any task of this case
                # now we can delete the member right away
                dbSession.drop(mapper)
                return {'isSuccess': True, 'message': 'Delete case member successfully!'}
            except:
                return {'isSuccess': False, 'message': 'Delete case member failed(dbSession.drop error)!'} 
        else:
            try:
                # the member is doing some tasks of this case
                # soft delete the member, which means set status "isMember" to 0
                mapper.isMember = 0
                dbSession.update(mapper)
                return {'isSuccess': True, 'message': 'Delete case member successfully! (Kept history)'}        
            except:            
                return {'isSuccess': False, 'message': 'Delete case member failed(dbSession.drop or dbSession.update error)!'}
        
#############################################

# everyone expect guest(role = none) can get case member by caseId        
@route("/case/getAllCaseMemberByCaseId")
def getAllCaseMemberByCaseIdFrontend():
    if (session.get("role") == None):
        return {"isSuccess": False, "message": "You are not logged in to perform this action!"}
    
    data = request.get_json()  # Parse the incoming JSON data
    print(f"get form: {data}")
    
    # input data validation
    try:
        caseId = validateInput(data, "caseId", int)
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

    # check if the case exists
    returnedData = getAllCaseMemberByCaseIdBackend(caseId)
    print("what is returned: ", returnedData)
    if (not isinstance(returnedData, list)):
        return returnedData # return {"isSuccess": False, "message": the message}
    userList: list[User] = returnedData
    
    return [i.toDict() for i in userList]

#############################################
 # endregion
 ##############################################