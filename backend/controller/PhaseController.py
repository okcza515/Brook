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

@route("/phase/getAllPhase")
def getAllPhase():
    session = getDBSession()
    phaseList: list[Phase] = session.select(Phase, "")
    return [i.toDict() for i in phaseList]

# Create phase
@route("/phase/createPhase", methods=["POST"]) 
def createPhase():
    session = getDBSession()
    data = request.get_json()

    # Extract the phaseName and set defaults for other fields
    phaseNameInput = data.get('phaseName', None)
    if not phaseNameInput:
        return {'isSuccess': False, 'message': 'Phase name is required!'}

    # Set default values for missing fields
    caseIdInput = int(data.get('caseID', 0)) 
    descriptionInput = data.get('description', '')  
    priorityInput = int(data.get('priority', 1))  
    statusInput = 1  
    startDateTimeInput = DateTimeColumn().getNowString()

    print(f"Received input: caseID={caseIdInput}, phaseName={phaseNameInput}, description={descriptionInput}, priority={priorityInput}, startDateTime={startDateTimeInput}")

    # Create the new Phase object
    new_phase = Phase().fromDict({
        "caseID": caseIdInput,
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

# test already 1076 paramet !pass
@route("/phase/getPhaseByID")
def getPhaseByID_frontend():
    data = request.get_json()  # Parse the incoming JSON data
    phaseID = int(data.get('phaseID', None))
    phase = getPhaseByID_backend(phaseID)
        
    return [i.toDict() for i in phase]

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




'''
def getPhaseMember_backend(phaseID, userID):
    session = getDBSession()
    clause = "WHERE phaseID=? AND userID=?"
    params = [phaseID, userID]
    print(f"Executing query to check for phase member: {phaseID} {userID}")
    existing_phase_member: list[PhaseMember] = session.select(PhaseMember, clause, parameter=params, limit=1)
    print(f"Query result for {phaseID} {userID}: {existing_phase_member}")
        
    return existing_phase_member

@route("/phase/getPhaseMember")    
def getPhaseMember_frontend():
    data = request.get_json()  # Parse the incoming JSON data
    phaseID = int(data.get('phaseID', None))
    userID = int(data.get('userID', None))
    existing_phase_member = getPhaseMember_backend(phaseID, userID)
        
    return [i.toDict() for i in existing_phase_member]

@route("/phase/addPhaseMember", methods=["POST"])
def addPhaseMember():
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    phaseIdInput = int(data.get('phaseID', None))
    userIdInput = int(data.get('userID', None))
        
    #check if the phase exists
    if (getPhaseByID_backend(phaseIdInput) == []):
        return {'isSuccess': False, 'message': 'The phase doesnt exist!'}
    else:
        #if the phase exists, check if the phase member already exists
        if (getPhaseMember_backend(phaseIdInput, userIdInput) != []):
            return {'isSuccess': False, 'message': 'The phase member already exists!'}
        else:
            new_phase_member = PhaseMember().fromDict({
                "userID": userIdInput,          # Assign projet to the user, 
                "phaseID": phaseIdInput,
                "isMember": 1
            })
                                
            if (session.insert(new_phase_member)):  # Checks if the inserting is success
                return{'isSuccess': True, 'message': 'Add phase member successfully!'}
            else:
                return {'isSuccess': False, 'message': 'Add phase member failed!'}
                
@route("/phase/deletePhaseMember", methods=["POST"])
def deletePhaseMember():
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    phaseIdInput = int(data.get('phaseID', None))
    userIdInput = int(data.get('userID', None))
        
    existing_phase_member = getPhaseMember_backend(phaseIdInput)

    if (existing_phase_member == []):
        return {'isSuccess': False, 'message': 'The phase member doesnt exist!'}
    else:
        if(session.select(TaskMember, f"WHERE phaseID={phaseIdInput} AND userID={userIdInput}") != []):
            #if the person is doing some tasks, set their "isMember" status to 0 as in "WAS_MEMBER" (but still keeping them in the phase)
            existing_phase_member[0].isMember = 0
            if (session.update(existing_phase_member[0])):  # Checks if the updating is success
                return{'isSuccess': True, 'message': 'Remove phase member successfully! (Kept history)'}
            else:
                return {'isSuccess': False, 'message': 'Remove phase member failed!'}    
        else:
            #if the person is doing nothing, delete the phase member right away
            if (session.drop(existing_phase_member[0])):  # Checks if the deleting is success
                return{'isSuccess': True, 'message': 'Remove phase member successfully! (removed right away!)'}
            else:
                return {'isSuccess': False, 'message': 'Remove phase member failed!'}

'''

# # test already 1076 paramet !pass 
# @route("/phase/createPhase", methods=["POST"])
# def createPhase():
#     session = getDBSession()
#     data = request.get_json()  # Parse the incoming JSON data
#     caseIdInput = int(data.get('caseID', None))
#     phaseNameInput = data.get('phaseName', None)
#     descriptionInput = data.get('description', None)
#     priorityInput = int(data.get('priority', None))
        
#     startDateTimeInput = DateTimeColumn().getNowString() # this data is not fetched from the input form, but created at the backend

        
#     print(f"get form: {caseIdInput} {phaseNameInput} {descriptionInput} {priorityInput} {startDateTimeInput}")
                
#     new_phase = Phase().fromDict({
#         "caseID": caseIdInput,
#         "phaseName": phaseNameInput,
#         "description": descriptionInput,
#         "priority": priorityInput,
#         "startDateTime": startDateTimeInput
#     })
                
#     if (session.insert(new_phase)):  # Checks if the inserting is success
#         return{'isSuccess': True, 'message': 'Create phase successfully!'}
#     else:
#         return {'isSuccess': False, 'message': 'Create phase failed!'}  


# test already 1076 paramet !pass 
@route("/phase/editPhase", methods=["POST"])
def editPhase():
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    phaseIdInput = int(data.get('phaseID', None))
    phaseNameInput = data.get('phaseName', None)
    descriptionInput = data.get('description', None)
    priorityInput = int(data.get('priority', None))
    statusInput = int(data.get('status', None))
    isCompleted = int(data.get('isComplete', None))

    print(f"get form: {phaseIdInput} {phaseNameInput} {descriptionInput} {priorityInput} {statusInput} {isCompleted}")
        
    if (isCompleted == 1):
        completedDateTimeInput = DateTimeColumn().getNowString()
    else:
        completedDateTimeInput = None

    print(f"Executing query to check for phase: {phaseIdInput}")
    phaseToEdit: list[Phase] = session.selectByID(Phase, ID= phaseIdInput)
    print(f"Query result for {phaseIdInput}: {phaseToEdit}")

        
    if (phaseToEdit == []):
        return {'isSuccess': False, 'message': 'The phase doesnt exist for editing!'}
    else:
        phaseToEdit[0].phaseName = phaseNameInput
        phaseToEdit[0].description = descriptionInput
        phaseToEdit[0].priority = priorityInput
        phaseToEdit[0].status = statusInput
        if (isCompleted == 1):
            phaseToEdit[0].completedDateTime = completedDateTimeInput
        if(session.update(phaseToEdit[0])):
            return {'isSuccess': True, 'message': 'Edit phase successful!'}
        else:  
            return {'isSuccess': False, 'message': 'Edit phase failed!'}