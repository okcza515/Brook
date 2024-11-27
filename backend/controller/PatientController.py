from flask import Flask, request, session,jsonify
from flask_session import Session
from brook.model.Patient import Patient
from brook.model.Gender import Gender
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

# @route('/api/getPatient', methods=['GET'])
# def getPatient():
#     """
#     ดึงรายชื่อผู้ป่วยทั้งหมดจากฐานข้อมูล
#     """
#     patients = Patient.query.all()  # ดึงข้อมูลจากฐานข้อมูล
#     return jsonify([patient.to_dict() for patient in patients]), 200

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
        # print(f"Data from form: {data}") 
        if not data:
            return {'error': 'No data provided in the form.'}, 400

        # เช็คว่ามีการส่งไฟล์มาด้วยหรือไม่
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
        # แปลงค่าของ gender จากข้อความ ('male' หรือ 'female') เป็นค่าของ Gender enum
        gender_str = data.get('gender').lower()  # ค่าที่รับมาอาจเป็น 'male' หรือ 'female'
        if gender_str == 'male':
            gender = Gender.MALE
        elif gender_str == 'female':
            gender = Gender.FEMALE
        else:
            return {'error': 'Invalid gender value. Please use "male" or "female".'}, 400

        new_patient = Patient(
            hn=data.get('hn'),
            firstname=data.get('firstname'),
            lastname=data.get('lastname'),
            dateOfBirth=datetime.strptime(data.get('dateOfBirth'), '%d/%m/%Y'),
            telephone=data.get('telephone'),
            gender=gender,
            email=data.get('email'),
            image=data.get('image')
        )

        # บันทึกข้อมูลลงฐานข้อมูล
        if session.insert(new_patient):
            return {'message': 'Patient added successfully'}, 200
        else:
            session.rollback()  # rollback หากเกิดข้อผิดพลาด
            return {'error': 'Failed to add patient.'}, 500


        #print("Patient Data:", data)

        # return {'message': 'Patient added successfully'}, 200

    except Exception as e:
        # print(f"Error: {str(e)}")
        return {'error': str(e)}, 400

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

@route ('/patient/getPatientByPatientId', methods=['GET'])
def getPatientByPatientId():
    data = request.get_json()
    try:
        patientId = validateInput(data, "patientId", int)
        patientList = queryPatientByPatientId(patientId)
    except Exception as e:
        return {'isSuccess': False, 'message': str(e)}
    return [patient.toDict() for patient in patientList]
# endregion
###############################################################