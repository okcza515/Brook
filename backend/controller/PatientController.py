from flask import Flask, request, session,jsonify
from flask_session import Session
from brook.model.Patient import Patient
from brook.util.Router import route
from datetime import datetime
import os
from werkzeug.utils import secure_filename
from flask import current_app as app

# กำหนดประเภทของไฟล์ที่อนุญาต
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}

# ตรวจสอบว่าไฟล์ที่ส่งมามีส่วนขยายที่อนุญาตหรือไม่
def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@route('/api/getPatient', methods=['GET'])
def getPatient():
    """
    ดึงรายชื่อผู้ป่วยทั้งหมดจากฐานข้อมูล
    """
    patients = Patient.query.all()  # ดึงข้อมูลจากฐานข้อมูล
    return jsonify([patient.to_dict() for patient in patients]), 200

@route('/api/addPatient', methods=['POST'])
def addPatient():
    try:
        # ตรวจสอบว่า UPLOAD_FOLDER ถูกตั้งค่าใน config
        upload_folder = app.config.get('UPLOAD_FOLDER')
        if not upload_folder:
            return {'error': 'UPLOAD_FOLDER is not configured.'}, 500

        # ตรวจสอบว่ามีโฟลเดอร์สำหรับอัปโหลดหรือไม่ หากไม่มี ให้สร้างขึ้น
        if not os.path.exists(upload_folder):
            os.makedirs(upload_folder)

        # รับข้อมูลจากฟอร์ม
        data = request.form.to_dict()
        if not data:
            return {'error': 'No data provided in the form.'}, 400
        # รับไฟล์รูปภาพจากฟอร์ม
        file = request.files.get('image')

        # ตรวจสอบว่าไฟล์มีอยู่และประเภทถูกต้องหรือไม่
        if file and file.filename:
            if allowed_file(file.filename):
                filename = secure_filename(file.filename)
                file_path = os.path.join(upload_folder, filename)
                if os.path.exists(file_path):
                    print(f"File uploaded successfully at {file_path}")
                try:
                    # บันทึกไฟล์ลงในโฟลเดอร์
                    file.save(file_path)
                    data['image_path'] = file_path  # เพิ่ม path ของไฟล์ลงในข้อมูล
                except Exception as save_error:
                    return {'error': f"Could not save file: {str(save_error)}"}, 500
            else:
                return {'error': 'Invalid file type. Only PNG, JPG, and JPEG are allowed.'}, 400
        
         # session = getDBSession()  
        # new_patient = Patient().fromDict(data) 

        # if session.insert(new_patient):  
        #     return {'message': 'Patient added successfully'}, 200
        # else:
        #     return {'error': 'Failed to add patient.'}, 500
       

        print("Patient Data:", data)

        return {'message': 'Patient added successfully'}, 200

    except Exception as e:
        return  {'error': str(e)}, 400
       

