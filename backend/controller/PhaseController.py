from flask import Flask, request, session, jsonify
from flask_session import Session
from brook.model.Phase import Phase
#from brook.model.PhaseMember import PhaseMember
from brook.model.TaskMember import TaskMember
from brook.model.Task import Task
from brook.model.Phase import Phase
from brook.util.DatabaseUtil import getDBSession
from xerial.DateTimeColumn import DateTimeColumn
from datetime import datetime #Datetime mockup
from brook.util.Router import route

from brook.util.InputValidation import validateInput
from brook.model.UserRole import UserRole, GUEST, TECHNICIAN, DOCTOR, ADMIN
from brook.controller.UserController import checkPermission

@route("/phase/getAllPhase")
def getAllPhase():
    session = getDBSession()
    phaseList: list[Phase] = session.select(Phase, "")
    return [i.toDict() for i in phaseList]

# Get Phase By Case Id
@route("/phase/getPhaseByCaseId", methods=["POST"])
def getPhasebyCaseID():
    try:
        session = getDBSession()
        request_data = request.get_json()  # Parse incoming JSON data
        case_id = request_data.get("caseId")  # Get case ID from the body
        phase: list[Phase] = session.select(Phase, "WHERE caseId = ? ",parameter= [case_id])
        # print(f"Query result for {case_id}: {phase}")
        return [i.toDict() for i in phase]

    except Exception as e:
        print(f"Error fetching phases: {e}")
        return jsonify({"error": "Internal server error"}), 500
    
# Get Phase By Case Id
@route("/phase/getPhaseByPhaseId", methods=["POST"])
def getPhasebyPhaseID():
    try:
        session = getDBSession()
        request_data = request.get_json()  # Parse incoming JSON data
        phase_id = request_data.get("phaseId")  # Get case ID from the body
        print("before")
        phase: list[Phase] = session.select(Phase, "WHERE id = ? ",parameter= [phase_id])
        print("after")
        print("##########",[i.toDict() for i in phase])
        print("after2")
        return [i.toDict() for i in phase]

    except Exception as e:
        print(f"Error fetching phases: {e}")
        return jsonify({"error": "Internal server error"}), 500

# @route("/phase/getPhaseByPhaseId", methods = ["POST"])
# def getPhaseByPhaseId(role = [TECHNICIAN, DOCTOR, ADMIN]):
#     try:
#         checkPermission(expectedRole=role)
#         data = request.get_json()
#         caseId = validateInput(data, "caseId", int)
#         case = getCase(caseId=caseId).toDict()
#         caseMemberMapperList: list[DiagnosingCaseMember] = getCaseMemberMapper(caseId=caseId, getAll=True)
#         members = [mapper.userId for mapper in caseMemberMapperList]
#         case["members"] = [{"id": i.id,"firstName": i.firstName,"lastName": i.lastName} for i in members]
#         return {"case": case}
#     except Exception as e:
#         return {"isSuccess": False, "message": str(e)}

# Create phase
@route("/phase/createPhase", methods=["POST"]) 
def createPhase():
    session = getDBSession()
    data = request.get_json()

    print("e1")

    # Extract the phaseName and set defaults for other fields
    phaseNameInput = data.get('phaseName', None)
    if not phaseNameInput:
        return {'isSuccess': False, 'message': 'Phase name is required!'}

    print(data.get('caseId'))
    print("e2")
    # Set default values for missing fields
    caseIdInput = int(data.get('caseId', 0)) 
    descriptionInput = data.get('description', '')  
    priorityInput = int(data.get('priority', 1))  
    statusInput = 1  
    startDateTimeInput = DateTimeColumn().getNowString()

    print("caseIdInput", caseIdInput)
    print(f"Received input: caseID={caseIdInput}, phaseName={phaseNameInput}, description={descriptionInput}, priority={priorityInput}, startDateTime={startDateTimeInput}")
    
    # Create the new Phase object
    new_phase = Phase().fromDict({
        "caseId": caseIdInput,
        "phaseName": phaseNameInput,
        "description": descriptionInput,
        "priority": priorityInput,
        "status": statusInput,
    })

    # Insert the new Phase into the database
    if session.insert(new_phase):  # Checks if the insertion is successful
        return {'isSuccess': True, 'message': 'Phase created successfully!'}
    else:
        return {'isSuccess': False, 'message': 'Failed to create phase!'}

@route('/phase/delete/<int:id>', methods=['DELETE'])
def delete_phase(id):
    session = getDBSession()
    try:
        # รับข้อมูล JSON จาก request
        phaseId = id
        phaseToDelete = session.select(Phase,"WHERE id= ?",parameter=[phaseId])
        
        if (phaseToDelete == []):
            return {'isSuccess': False, 'message': 'The phase doesnt exist for deleting!'}

        session.drop(phaseToDelete[0])
        if(session.drop(phaseToDelete[0])):
                return{'isSuccess': True, 'message': 'Delete Phase successful!'}
        else:
            return {'isSuccess': False, 'message': 'Delete Phase failed!'}

    except:
        return {"isSuccess": False, "message": "Delete fail"}
    

def getPhaseByID_backend(phaseID):
    session = getDBSession()
    print(f"Executing query to check for phase: {phaseID}")
    phase: list[Phase] = session.select(Phase, "WHERE id = ? ",parameter= [phaseID])
    print(f"Query result for {phaseID}: {phase}")
        
    return phase


@route("/phase/getPhaseByPhaseName")
def getPhaseByPhaseName():
    session = getDBSession()
    #list all phase of the phaseID
    clause = "WHERE phaseName=?"
    params = [request.get_json().get('phaseName', None)]
    print(f"Executing query to check for phase of the phaseName: {params}")

    phaseList: list[Phase] = session.select(Phase, clause, parameter=params)
    return [i.toDict() for i in phaseList]

@route('/phase/editPhase', methods=['POST'])
def edit_phase():
    session = getDBSession()  # เริ่มการเชื่อมต่อฐานข้อมูล
    try:
        # รับข้อมูล JSON จาก request
        data = request.get_json()

        # รับข้อมูลที่ต้องการ
        phase_id = data.get('id')  # Phase ID ที่ต้องการแก้ไข
        phase_name = data.get('phaseName')  # ชื่อ Phase ใหม่
        description = data.get('description')  # คำอธิบายใหม่
        status = data.get('status')  # สถานะใหม่

        # ตรวจสอบว่า phase_id ถูกส่งมาหรือไม่
        if not phase_id:
            return jsonify({'isSuccess': False, 'message': 'Phase ID is required!'}), 400

        try:
            phase_id = int(phase_id)
        except ValueError:
            return jsonify({'isSuccess': False, 'message': 'Invalid Phase ID! Must be an integer.'}), 400

        # ดึง Phase ที่ต้องการแก้ไขจากฐานข้อมูล
        phase_to_update = session.selectByID(Phase, ID=phase_id)
        if not phase_to_update:
            return jsonify({'isSuccess': False, 'message': f'Phase with ID {phase_id} not found!'}), 404

        # อัปเดตฟิลด์เฉพาะที่ส่งมา
        if phase_name is not None:
            phase_to_update.phaseName = phase_name
        if description is not None:
            phase_to_update.description = description
        if status is not None:
            try:
                status = int(status)
                if status < 1 or status > 3:
                    return jsonify({'isSuccess': False, 'message': 'Status must be between 1 and 3!'}), 400
                phase_to_update.status = status
            except ValueError:
                return jsonify({'isSuccess': False, 'message': 'Status must be an integer!'}), 400

        # อัปเดตเวลาที่แก้ไขล่าสุด
        phase_to_update.updatedAt = datetime.now()

        # บันทึกการเปลี่ยนแปลงในฐานข้อมูล
        session.update(phase_to_update)
        return jsonify({'isSuccess': True, 'message': 'Phase updated successfully!'}), 200

    except Exception as e:
        # จับข้อผิดพลาดและส่งข้อความแจ้งกลับ
        return jsonify({'isSuccess': False, 'message': f'Internal Server Error: {str(e)}'}), 500