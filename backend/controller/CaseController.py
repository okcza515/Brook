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
from brook.model.UserRole import UserRole, GUEST, TECHNICIAN, DOCTOR, ADMIN
from xerial.DateTimeColumn import DateTimeColumn
from datetime import datetime
from brook.controller.UserController import checkPermission
from brook.controller.DoctorController import getDoctorInfo as getDoctorByUserId
from brook.controller.PatientController import queryPatientByPatientId

#################################################
# region :function that are not called by  but used in backend
def queryAllCase():
    dbSession = getDBSession()
    try:
        caseList: list[DiagnosingCase] = dbSession.select(DiagnosingCase, "")
        return caseList
    except:
        raise Exception

def queryAllCaseByMemberUserId(userId, isRelated=True):
    
    dbSession = getDBSession()
    
    clause = "WHERE userId=?"
    params = [userId]
    
    try:
        caseMemberMapperList: list[DiagnosingCaseMember] = dbSession.select(DiagnosingCaseMember, clause, parameter=params, isRelated=isRelated)
        caseList: list[DiagnosingCase] = [i.caseId for i in caseMemberMapperList]
        return caseList
    except:
        raise Exception
    
def queryAllCaseByDoctorId(doctorId):
    dbSession = getDBSession()
    
    clause = "WHERE doctorId=?"
    params = [doctorId]
    try:
        caseList: list[DiagnosingCase] = dbSession.select(DiagnosingCase, clause, parameter=params)
        return caseList
    except:
        raise Exception
    
def queryCaseMemberMapper(caseId, userId):
    dbSession = getDBSession()
    clause = "WHERE caseId=? AND userId=?"
    params = [caseId, userId]
    
    try:
        caseMemberMapperList: list[DiagnosingCaseMember] = dbSession.select(DiagnosingCaseMember, clause, parameter=params)
    except:
        raise Exception
                
    return caseMemberMapperList

def queryAllCaseMemberMapperByCaseId(caseId, isRelated=True):
    dbSession = getDBSession()
    clause = "WHERE caseId=?"
    params = [caseId]
    
    try:
        caseMemberMapperList: list[DiagnosingCaseMember] = dbSession.select(DiagnosingCaseMember, clause, parameter=params, isRelated=isRelated)
        return caseMemberMapperList
    except:
        raise Exception

def queryAllCaseMemberMapperByUserId(userId, isRelated=True):
    dbSession = getDBSession()
    clause = "WHERE userId=?"
    params = [userId]
    
    try:
        caseMemberMapperList: list[DiagnosingCaseMember] = dbSession.select(DiagnosingCaseMember, clause, parameter=params, isRelated=isRelated)
        return caseMemberMapperList
    except:
        raise Exception
    
def queryAllCaseByPatientId(patientId):
    dbSession = getDBSession()
    
    clause = "WHERE patientId=?"
    params = [patientId]
    try:
        caseList: list[DiagnosingCase] = dbSession.select(DiagnosingCase, clause, parameter=params)
        return caseList
    except:
        raise Exception
    
def queryCaseByCaseId(caseId, isRelated=False,hasChildren=False):
    dbSession = getDBSession()
    
    try:
        caseList: list[DiagnosingCase] = dbSession.select(DiagnosingCase, "WHERE id =?", parameter=[caseId], isRelated=isRelated, hasChildren=hasChildren)
        return caseList
    except:
        raise Exception
    
def getCase(getAll = False, getIndex = 0, 
            caseId = None, userId = None, doctorId = None, patientId = None, 
            shouldExist = True, 
            errorMessage = None):
    if(caseId):
        caseList: list[DiagnosingCase] = queryCaseByCaseId(caseId)
    elif(userId):
        caseList: list[DiagnosingCase] = queryAllCaseByMemberUserId(userId)
    elif(doctorId):
        caseList: list[DiagnosingCase] = queryAllCaseByDoctorId(doctorId)
    elif(patientId):
        caseList: list[DiagnosingCase] = queryAllCaseByPatientId(patientId)
    elif getAll:
        caseList: list[DiagnosingCase] = queryAllCase()
    else:
        raise Exception("Please provide either caseId or userId or doctorId or patientId (or getAll=True)")
    caseFound = bool(caseList)
    
    if shouldExist and not caseFound:
        raise Exception(errorMessage if errorMessage else 'Case not found')
    elif not shouldExist and caseFound:
        raise Exception(errorMessage if errorMessage else 'Case already exist')
    return caseList if getAll else caseList[getIndex] if caseFound else None

def getCaseMemberMapper(getAll = False, getIndex = 0, 
            caseId = None, userId = None,
            shouldExist = True, 
            errorMessage = None):
    if(caseId and userId):
        caseMemberMapperList: list[DiagnosingCaseMember] = queryCaseMemberMapper(caseId, userId)
    elif caseId:
        caseMemberMapperList: list[DiagnosingCaseMember] = queryAllCaseMemberMapperByCaseId(caseId)
    elif userId:
        caseMemberMapperList: list[DiagnosingCaseMember] = queryAllCaseMemberMapperByUserId(userId)
    else:
        raise Exception("Please provide caseId")
    
    caseMemberMapperFound = bool(caseMemberMapperList)
    
    if shouldExist and not caseMemberMapperFound:
        raise Exception(errorMessage if errorMessage else 'CaseMemberMapper not found')
    elif not shouldExist and caseMemberMapperFound:
        raise Exception(errorMessage if errorMessage else 'CaseMemberMapper already exist')
    return caseMemberMapperList if getAll else caseMemberMapperList[getIndex] if caseMemberMapperFound else None

def anyCasePhaseExist(caseId):
    dbSession = getDBSession()
    clause = "WHERE caseId=?"
    params = [caseId]
    try:
        phaseList: list[Phase] = dbSession.select(Phase, clause, parameter=params)
        if phaseList == []:
            return False
        return True
    except:
        raise Exception

def format_data(doctors_and_techs):
    result = {"data": {"doctors": [], "technicians": []}}

    for person in doctors_and_techs:
        formatted_person = {
            "id": person["id"],
            "firstName": person["firstName"],
            "lastName": person["lastName"]
        }
        if person["role"] == 2:
            result["data"]["doctors"].append(formatted_person)
        elif person["role"] == 1:
            result["data"]["technicians"].append(formatted_person)

    return result
# endregion
#################################################

###############################################
# region :functions that are called by 

#############################################

@route("/case/getAllCase", methods = ["POST"]) 
def getAllCase(role = ADMIN):
    try:
        checkPermission(expectedRole=role)
        caseList: list[DiagnosingCase] = getCase(getAll=True)
        return [i.toDict() for i in caseList]
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

#############################################

@route("/case/getAllCaseByMemberUserId", methods = ["POST"])
def getAllCaseByMemberUserId():    
    try:
        data = request.get_json() 
        userId = validateInput(data, "userId", int)
        checkPermission(expectedUserId=userId, expectedRole= ADMIN)
        caseList: list[DiagnosingCase]= getCase(userId=userId, getAll=True)
        return [i.toDict() for i in caseList]
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}  
    
#############################################        

@route("/case/getAllCaseByDoctorId", methods = ["POST"])
def getAllCaseByDoctorId(role = DOCTOR):
    try:
        data = request.get_json() 
        doctorId = validateInput(data, "doctorId", int)
        
        doctorList: list[Doctor] = getDoctorByUserId(doctorId)
        if doctorList == []:
            raise Exception("No doctor found!")
        doctor = doctorList[0]
        
        checkPermission(expectedUserId=doctor["userId"], expectedRole= role)
        caseList: list[DiagnosingCase]= getCase(doctorId=doctorId, getAll=True)
        return [i.toDict() for i in caseList]
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}
#############################################

@route("/case/getAllCaseByPatientId", methods = ["POST"])
def getAllCaseByPatientId(role = ADMIN):    
    try:
        checkPermission(expectedRole=role)
        data = request.get_json()
        patientId = validateInput(data, "patientId", int)
        caseList: list[DiagnosingCase]= getCase(patientId=patientId, getAll=True)
        return [i.toDict() for i in caseList]
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

#############################################

@route("/case/getCaseByCaseId", methods = ["POST"])
def getCaseByCaseId(role = [TECHNICIAN, DOCTOR, ADMIN]):
    try:
        checkPermission(expectedRole=role)
        data = request.get_json()
        caseId = validateInput(data, "caseId", int)
        case = getCase(caseId=caseId).toDict()
        caseMemberMapperList: list[DiagnosingCaseMember] = getCaseMemberMapper(caseId=caseId, getAll=True)
        members = [mapper.userId for mapper in caseMemberMapperList]
        case["members"] = [{"id": i.id,"firstName": i.firstName,"lastName": i.lastName} for i in members]
        return {"case": case}
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

#############################################

@route("/case/createCase", methods=["POST"])
def createCase(role = ADMIN):    
    try:
        checkPermission(expectedRole=role)
        data = request.get_json()  
        case: DiagnosingCase = DiagnosingCase().fromDict(data)
        case.validate()
        
        doctorList = getDoctorByUserId(case.doctorId)
        case.toDict()

        doctorList = getDoctorByUserId([case.doctorId])
        if doctorList == []:
            raise Exception("No doctor found!")
        
        patientList = queryPatientByPatientId(case.patientId)
        if patientList == []:
            raise Exception("No patient found!")
        
        dbSession = getDBSession()
        dbSession.insert(case)
        return{'isSuccess': True, 'message': 'Create case successfully!', "case": case.toDict()}
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}
            

#############################################

@route("/case/editCase", methods=["POST"])
def editCase(role = ADMIN):    
    try:
        checkPermission(expectedRole=role)
        data = request.get_json()
        caseId = validateInput(data, "caseId", int)
        case = getCase(caseId= caseId)
        case.fromDict(data)
        case.validate()
        
        doctorList = getDoctorByUserId(case.doctorId)
        if doctorList == []:
            raise Exception("No doctor found!")
        
        patientList = queryPatientByPatientId(case.patientId)
        if patientList == []:
            raise Exception("No patient found!")
        
        dbSession = getDBSession()
        dbSession.update(case)
        return {'isSuccess': True, 'message': 'Edit case successful!'}
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

#############################################

@route("/case/deleteCaseByCaseId", methods = ["POST"])
def deleteCaseByCaseId(role = ADMIN):
    try:
        checkPermission(expectedRole=role)
        data = request.get_json() 
        caseId = validateInput(data, "caseId", int)
        case = getCase(caseId=caseId)
        
        dbSession = getDBSession()
        if anyCasePhaseExist(caseId):
            case.isDeleted = 1
            dbSession.update(case)
        else:
            dbSession.drop(case)
        return {'isSuccess': True, 'message': 'Delete Case successful!'}
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}             
#############################################

@route("/case/addCaseMember", methods=["POST"])
def addCaseMember(role = ADMIN):
    try:
        checkPermission(expectedRole=role)
        dbSession = getDBSession()
        data = request.get_json()
        caseMemberMapper = DiagnosingCaseMember().fromDict(data)
        caseMemberMapper.validate()
        
        getCase(caseId= caseMemberMapper.caseId)
        getCaseMemberMapper(caseId=caseMemberMapper.caseId, userId= caseMemberMapper.userId, shouldExist=False)
        
        dbSession.insert(caseMemberMapper)
        return {'isSuccess': True, 'message': 'Add case member successfully!'}
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}        
#############################################

@route("/case/deleteCaseMember", methods=["POST"])
def deleteCaseMember(role = ADMIN):
    try:
        checkPermission(expectedRole=role)
        dbSession = getDBSession()
        data = request.get_json()
        dummyMapper = DiagnosingCaseMember().fromDict(data)
        dummyMapper.validate()
        caseMemberMapper: DiagnosingCaseMember = getCaseMemberMapper(caseId= dummyMapper.caseId, userId= dummyMapper.userId)
        
        taskList: list[Task] = caseMemberMapper.tasks
        if (taskList == []):
            dbSession.drop(caseMemberMapper)
            return {'isSuccess': True, 'message': 'Delete case member successfully!'}
        else:
            caseMemberMapper.isMember = 0
            dbSession.update(caseMemberMapper)

    except Exception as e:
        return {"isSuccess": False, "message": str(e)}        
#############################################

@route("/case/getAllCaseMemberByCaseId", methods = ["POST"])
def getAllCaseMemberByCaseId():
    try:
        data = request.get_json()
        caseId = validateInput(data, "caseId", int)
        caseMemberMapper = getCaseMemberMapper(caseId=caseId, getAll=True)
        userList = [i.userId for i in caseMemberMapper]
        return [i.toDict() for i in userList]
    except Exception as e:
        return {"isSuccess": False, "message": str(e)}

#############################################

@route("/case/getOptions/DoctorsAndTechs") 
def getDocsAndTechs(role = ADMIN):

    dbSession = getDBSession()
    try:
        Users: list[User] = dbSession.select(User, "")
        user = [i.toDict() for i in Users]
        data = format_data(user)
        return data
    except:
        return {"isSuccess": False, "message": "Select Case failed(dbSession.select error)!"}
#############################################
# endregion
##############################################

# doctorpwd1
# $argon2id$v=19$m=65536,t=3,p=4$V+VjhU2Ty0qeOMQz7wpHPw$eY3jLAN7sCItQfUVG/qF7UmNWyD4JFk/dNXeW1TmE1w
# techpwd1
# $argon2id$v=19$m=65536,t=3,p=4$XGp+N0DkjN7r+jakeCI9nw$b+bjq/O7OaSQiuLNHjnZb7U5UbXmPoPy94QdHTPlXYY
# doctorpwd2
# $argon2id$v=19$m=65536,t=3,p=4$VDIBUaVcSq3IsfDW9uOROQ$+Bai1IPUCihlLz0Fj53VX8O4w95nv6KiS1fQyd4K04E
# techpwd2
# $argon2id$v=19$m=65536,t=3,p=4$7ygSHIXfAQLZj9KtgXQ/TA$oiVvS14Z16oEbrgtOmdziiluV13mCxPjtjTGvGUv0Jo



# email doctor1@gmail.com password $argon2id$v=19$m=65536,t=3,p=4$V+VjhU2Ty0qeOMQz7wpHPw$eY3jLAN7sCItQfUVG/qF7UmNWyD4JFk/dNXeW1TmE1w
# # techpwd1
# email doctor2@gmail.com password $argon2id$v=19$m=65536,t=3,p=4$VDIBUaVcSq3IsfDW9uOROQ$+Bai1IPUCihlLz0Fj53VX8O4w95nv6KiS1fQyd4K04E
# # techpwd2

# email tech1@gmail.com password $argon2id$v=19$m=65536,t=3,p=4$XGp+N0DkjN7r+jakeCI9nw$b+bjq/O7OaSQiuLNHjnZb7U5UbXmPoPy94QdHTPlXYY
# email tech2@gmail.com password $argon2id$v=19$m=65536,t=3,p=4$7ygSHIXfAQLZj9KtgXQ/TA$oiVvS14Z16oEbrgtOmdziiluV13mCxPjtjTGvGUv0Jo