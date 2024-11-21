from flask import Flask, request, session,jsonify
from flask_session import Session
from brook.model.Patient import Patient
from brook.util.Router import route
from datetime import datetime
import os
from werkzeug.utils import secure_filename
from flask import current_app as app
from uuid import uuid4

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

@route('/api/addPatient', methods=['POST'])
def addPatient():
    try:
        upload_folder = app.config.get('UPLOAD_FOLDER')
        if not upload_folder:
            return {'error': 'UPLOAD_FOLDER is not configured.'}, 500
        if not os.path.exists(upload_folder):
            os.makedirs(upload_folder)

        data = request.form.to_dict()
        if not data:
            return {'error': 'No data provided in the form.'}, 400

        file = request.files.get('image')

        if file and file.filename:
            if allowed_file(file.filename):
                try:
                    #UUID เอามาใช้เพื่อทำให้เก็บชื่อไฟล์ที่ไม่ซ้ำกัน
                    # สร้างชื่อไฟล์ใหม่ด้วย UUID และต่อท้ายด้วยชื่อไฟล์ที่ปลอดภัย 
                    filename = f"{uuid4().hex}_{secure_filename(file.filename)}"
                    file_path = os.path.join(upload_folder, filename)
                    file.save(file_path)  # บันทึกไฟล์ลงในโฟลเดอร์
                    data['image'] = file_path  # เพิ่ม path ของไฟล์ลงในข้อมูล

                except Exception as save_error:
                    return {'error': f"Could not save file: {str(save_error)}"}, 500
            else:
                return {'error': 'Invalid file type. Only PNG, JPG, and JPEG are allowed.'}, 400
        else:
            return {'error': 'No image file provided or file is invalid.'}, 400

        # session = getDBSession()  
        # new_patient = Patient().fromDict(data) 

        # if session.insert(new_patient):  
        #     return {'message': 'Patient added successfully'}, 200
        # else:
        #     return {'error': 'Failed to add patient.'}, 500

        print("Patient Data:", data)

        return {'message': 'Patient added successfully'}, 200

    except Exception as e:
        return {'error': str(e)}, 400