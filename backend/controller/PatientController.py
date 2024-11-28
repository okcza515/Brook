from flask import Flask, request, session,jsonify
from flask_session import Session
from brook.model.Patient import Patient
from brook.model.Gender import Gender
from brook.model.Task import Task
from brook.model.Doctor import Doctor
from brook.util.DatabaseUtil import getDBSession
from brook.util.Router import route
from datetime import datetime
import os
from werkzeug.utils import secure_filename
from flask import current_app as app
from uuid import uuid4
from brook.util.InputValidation import validateInput

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}
def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@route("/getPatient", methods=["GET"])
def getAllPatients():
    """
    Handles fetching of all patients, optionally filtered by name, email, or other attributes.
    """
    hn = request.args.get("hn", "")
    name = request.args.get("name", "")
    try:
        # เรียกฟังก์ชันการดึงข้อมูลผู้ป่วย
        patients = getAllPatientsInfo(hn =hn, name=name)
        
        return jsonify({"isSuccess": True, "data": patients}), 200
    except Exception as e:
        app.logger.error(f"Error in getAllPatients: {str(e)}")
        return jsonify({"isSuccess": False, "message": "Error occurred while fetching patients."}), 500

def getAllPatientsInfo(name="", hn=""):
    """
    Fetches all patients, optionally filters based on hn or name.
    """
    db_session = getDBSession()
    clause = ""
    parameters = []

    if hn:
        clause += " WHERE hn LIKE ?"
        parameters.append(f"%{hn}%")

    if name:
        if clause:
            clause += " AND (LOWER(firstname) LIKE LOWER(?) OR LOWER(lastname) LIKE LOWER(?))"
        else:
            clause += " WHERE (LOWER(firstname) LIKE LOWER(?) OR LOWER(lastname) LIKE LOWER(?))"
        parameters.extend([f"%{name}%", f"%{name}%"])

    try:
        # ใช้ select เพื่อดึงข้อมูลจาก table `patients`
        patient_list = db_session.select(Patient, clause=clause, parameter=parameters)
        # แปลงข้อมูลเป็น dictionary ตามที่ต้องการ
        return [patient.toDict() for patient in patient_list]
    except Exception as e:
        app.logger.error(f"Error in getAllPatientsInfo: {str(e)}")
        return []

@route('/addPatient', methods=['POST'])
def addPatient():
    session = getDBSession()
    try:
        upload_folder = app.config.get('UPLOAD_FOLDER')
        if not upload_folder:
            return {'error': 'UPLOAD_FOLDER is not configured.'}, 500
        if not os.path.exists(upload_folder):
            os.makedirs(upload_folder)

        data = request.form.to_dict()
        print(f"Data from form: {data}") 
        if not data:
            return {'error': 'No data provided in the form.'}, 400
        
        #print(f"Files in request: {request.files}")
        file = request.files.get('image')  
        if file and file.filename:
            if allowed_file(file.filename):
                try:
                    # ใช้ UUID เพื่อทำให้ชื่อไฟล์ไม่ซ้ำกัน
                    filename = f"{uuid4().hex}_{secure_filename(file.filename)}"
                    file_path = os.path.join(upload_folder, filename)
                    file.save(file_path)  
                    data['image'] = file_path 

                except Exception as save_error:
                    return {'error': f"Could not save file: {str(save_error)}"}, 500
            else:
                return {'error': 'Invalid file type. Only PNG, JPG, and JPEG are allowed.'}, 400
        else:
            data['image'] = None

        # print(f"Processed Data: {data}")
        
        # gender_str = data.get('gender').lower() 
        # if gender_str == 'male':
        #     gender = Gender.MALE
        # elif gender_str == 'female':
        #     gender = Gender.FEMALE
        # else:
        #     return {'error': 'Invalid gender value. Please use "male" or "female".'}, 400
        gender_str = data.get('gender')
        if gender_str:
            gender_str = gender_str.lower()
            if gender_str == 'male':
                gender = Gender.MALE
            elif gender_str == 'female':
                gender = Gender.FEMALE
            else:
                gender = None
        else:
            gender = None

        dateTimeInput = datetime.strptime(data.get('dateOfBirth'), '%Y-%m-%d')
        new_patient = Patient(
            hn=data.get('hn'),
            firstname=data.get('firstname'),
            lastname=data.get('lastname'),
            dateOfBirth=dateTimeInput,
            telephone=data.get('telephone'),
            gender=gender,
            email=data.get('email'),
            image=data['image']
            #image=data.get('image')
        )

        # บันทึกข้อมูลลงฐานข้อมูล
        if session.insert(new_patient):
            return {'message': 'Patient added successfully'}, 200
        else:
            session.rollback()  
            return {'error': 'Failed to add patient.'}, 500


    except Exception as e:
        # print(f"Error: {str(e)}")
        return {'error': str(e)}, 400

@route("/deletePatientByHN", methods=["DELETE"])
def deletePatientByHN():
    try:
        data = request.get_json()
        hn = data.get("hn")

        # Debugging log
        print(f"Received hn: {hn} (type: {type(hn)})")

        # Validate hn
        if not hn:
            print("HN validation failed.")
            return jsonify({"success": False, "message": "Invalid or missing hospital number (hn)."}), 400
        
        # ตรวจสอบว่า hn เป็นตัวเลขหรือไม่ และแปลงเป็น int
        try:
            hn = int(hn)  # แปลง hn เป็นตัวเลข
        except ValueError:
            print("HN is not a valid number.")
            return jsonify({"success": False, "message": "Invalid hospital number (hn)."}), 400

        # Fetch the database session
        dbSession = getDBSession()
        if not dbSession:
            print("Database session could not be created.")
            return jsonify({"success": False, "message": "Database session error."}), 500

        # Query the patient record
        patient = dbSession.query(Patient).filter_by(hn=hn).first()
        if not patient:
            print(f"Patient with HN {hn} not found.")
            return jsonify({"success": False, "message": "Patient not found."}), 404

        # Delete the patient record
        try:
            dbSession.delete(patient)
            dbSession.commit()
        except Exception as db_error:
            print(f"Database commit error: {db_error}")
            dbSession.rollback()
            return jsonify({"success": False, "message": "Database transaction failed."}), 500

        print(f"Patient with HN {hn} deleted successfully.")
        return jsonify({"success": True, "message": "Patient deleted successfully."}), 200

    except Exception as e:
        print(f"Error deleting patient: {e}")
        return jsonify({"success": False, "message": "An error occurred while deleting the patient."}), 500
###############################################################
# region this region is coded by nutchapong pramualsap 64070501092 that is doing case which is needed to check the patient
# this may need to be refactored later by the group that has duty to do Patient
def queryPatientByPatientId(patientId):
    dbSession = getDBSession()
    try:
        clause = "WHERE id=?"
        params = [patientId]
        patientList: list[Patient] = dbSession.select(Patient, clause, parameter=params)
        return patientList
    except:
        raise Exception

@route ('/patient/getPatientByPatientId', methods=['POST'])
def getPatientByPatientId():
    data = request.get_json()
    try:
        patientId = validateInput(data, "patientId", int)
        patientList = queryPatientByPatientId(patientId)
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
    return patientList[0].toDict()
# endregion
###############################################################
