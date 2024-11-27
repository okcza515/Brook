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

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}
def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# @route('/getPatient', methods=['GET'])
# def getPatient():
#     try:
#         session = getDBSession()  # ใช้ session จาก getDBSession()
#         patients = session.query(Patient).all()  # ดึงข้อมูลผู้ป่วยทั้งหมด
#         patient_list = [patient.to_dict() for patient in patients]  # แปลงเป็น dictionary
#         return jsonify(patient_list), 200
#     except Exception as e:
#         return {'error': str(e)}, 500
#     finally:
#         session.close()  # ปิด session เมื่อเสร็จสิ้น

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
        
        print(f"Files in request: {request.files}")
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
            return {'error': 'No file found in the request.'}

        # print(f"Processed Data: {data}")
        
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
            image=data.get('image')
        )

        # บันทึกข้อมูลลงฐานข้อมูล
        if session.insert(new_patient):
            return {'message': 'Patient added successfully'}, 200
        else:
            session.rollback()  
            return {'error': 'Failed to add patient.'}, 500


        # print("Patient Data:", data)

        # return {'message': 'Patient added successfully'}, 200

    except Exception as e:
        # print(f"Error: {str(e)}")
        return {'error': str(e)}, 400




