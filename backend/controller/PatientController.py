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
import base64

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}
def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@route("/getPatient", methods=["GET"])
def getAllPatients():
    hn = request.args.get("hn", "")
    name = request.args.get("name", "")
    try:
        patients = getAllPatientsInfo(hn =hn, name=name)
        
        return jsonify({"isSuccess": True, "data": patients}), 200
    except Exception as e:
        app.logger.error(f"Error in getAllPatients: {str(e)}")
        return jsonify({"isSuccess": False, "message": "Error occurred while fetching patients."}), 500

def getAllPatientsInfo(name="", hn=""):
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
        patient_list = db_session.select(Patient, clause=clause, parameter=parameters)

        patients = []
        for patient in patient_list:
            patient_data = patient.toDict()

            if patient_data.get("gender") == Gender.MALE:
                patient_data["gender"] = "male"
            elif patient_data.get("gender") == Gender.FEMALE:
                patient_data["gender"] = "female"

            # อ่านและแปลง path ของภาพเป็น Base64
            if patient_data.get("image") and os.path.isfile(patient_data["image"]):
                try:
                    with open(patient_data["image"], "rb") as image_file:
                        encoded_image = base64.b64encode(image_file.read()).decode("utf-8")
                        patient_data["image"] = f"data:image/jpeg;base64,{encoded_image}"  # แปลงเป็น Base64
                except Exception as e:
                    app.logger.error(f"Error reading image file: {str(e)}")
                    patient_data["image"] = None  # ถ้าอ่านไม่ได้ ให้ตั้งเป็น None

            patients.append(patient_data)

        return patients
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
        
        file = request.files.get('image')  
        if file and file.filename:
            if allowed_file(file.filename):
                try:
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
        
        gender_str = data.get('gender').lower() 
        if gender_str == 'male':
            gender = Gender.MALE
        elif gender_str == 'female':
            gender = Gender.FEMALE
        else:
            return {'error': 'Invalid gender value. Please use "male" or "female".'}, 400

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
        )

        if session.insert(new_patient):
            return {'message': 'Patient added successfully'}, 200
        else:
            session.rollback()  
            return {'error': 'Failed to add patient.'}, 500

    except Exception as e:
        return {'error': str(e)}, 400

@route("/deletePatientByHN", methods=["DELETE"])
def deletePatientByHN():
    dbSession = getDBSession()
    try:
        data = request.get_json()
        hn = data.get("hn")

        if isinstance(hn, dict):
            hn = hn.get("hn")

        if not hn:
            return jsonify({"success": False, "message": "Invalid or missing hospital number (hn)."}), 400
        try:
            hn = int(hn)  
        except ValueError:
            return jsonify({"success": False, "message": "Invalid hospital number (hn)."}), 400

        patientList  = dbSession.select(Patient, "WHERE hn=?",  parameter= [hn])
        if not patientList:
            return jsonify({"success": False, "message": "Patient not found."}), 404

        dbSession.drop(patientList[0])
        return jsonify({"success": True, "message": "Patient deleted successfully."}), 200

    except Exception as e:
        print(f"Error deleting patient: {e}")
        return jsonify({"success": False, "message": "An error occurred while deleting the patient."}), 500

@route("/editPatientByHN", methods=["EDIT"])
def editPatientByHN():
    dbSession = getDBSession()
    try:
        data = request.get_json()
        hn = data.get("hn")
        updates = data.get("updates")

         if isinstance(hn, dict):
            hn = hn.get("hn")

        if not hn:
            return jsonify({"success": False, "message": "Invalid or missing hospital number (hn)."}), 400
        
        try:
            hn = int(hn)  
        except ValueError:
            return jsonify({"success": False, "message": "Invalid hospital number (hn)."}), 400

        if not updates or not isinstance(updates, dict):
            return jsonify({"success": False, "message": "Invalid or missing updates."}), 400

        patientList = dbSession.select(Patient, "WHERE hn=?", parameter=[hn])
        if not patientList:
            return jsonify({"success": False, "message": "Patient not found."}), 404
        
        patient = patientList[0]

        for field, value in updates.items():
            if hasattr(patient, field): 
                setattr(patient, field, value)
            else:
                return jsonify({"success": False, "message": f"Field '{field}' does not exist in the patient record."}), 400

        dbSession.commit() 
        return jsonify({"success": True, "message": "Patient updated successfully."}), 200

    except Exception as e:
        print(f"Error editing patient: {e}")
        return jsonify({"success": False, "message": "An error occurred while editing the patient."}), 500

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
