from flask import Flask, request, jsonify, send_file, abort
from flask import current_app as app
from brook.util.Router import route
from brook.util.DatabaseUtil import getDBSession
from brook.model.Phase import Phase
from brook.model.PhaseModel import PhaseModel
from brook.util.InputValidation import validateInput
from brook.model.UserRole import UserRole, GUEST, TECHNICIAN, DOCTOR, ADMIN
from brook.controller.UserController import checkPermission
import os

def getModel(phaseId, modelId = None, modelName = None):
    dbSession = getDBSession()
    uploadFolder = app.config.get('UPLOAD_3D_FOLDER')
    if phaseId is None:
        return {'isSuccess': False, 'message': 'phaseId is required'}, 400
    try:
        if modelId:
            modelList: list[PhaseModel] = dbSession.select(PhaseModel, 'WHERE id = ?', parameter = [modelId])
            return modelList[0]
        elif modelName:
            savePath = os.path.join(uploadFolder, modelName)
            modelList: list[PhaseModel] = dbSession.select(PhaseModel, 'WHERE model = ?', parameter = [savePath])
            if len(modelList) == 0:
                return False
            return modelList[0]
        else:
            modelList: list[PhaseModel] = dbSession.select(PhaseModel, 'WHERE phaseid = ?', parameter = [phaseId])
            return modelList
    except Exception as error:
        print(error)
        return {"isSuccess": False, "message": "Select User failed(dbSession.select error)!"}, 500

# get all files by phaseId
@route("/upload/getAllFileByPhaseId", methods=["POST"])
def getAllFileByPhaseId(role = [TECHNICIAN, DOCTOR, ADMIN]):
    checkPermission(expectedRole=role)
    data = request.get_json()
    phaseId = validateInput(data, "phaseId", int)
    try:
        if phaseId is None:
            return {"isSuccess": False, "message": "phaseId is required"}, 400
        modelList = getModel(phaseId)
        modelData: list[PhaseModel] = [i.toDict() for i in modelList]
        return {"isSuccess": True, "data": modelData}, 200
    except Exception as error:
        print("Error getAllFileByPhaseId",error)
        return {"isSuccess": False, "message": str(error)}, 500

# Get the file by id
@route("/upload/getFile", methods=["POST"])
def getFileById(role = [TECHNICIAN, DOCTOR, ADMIN]):
    checkPermission(expectedRole=role)
    data = request.get_json()
    phaseId = validateInput(data, "phaseId", int)
    modelId = validateInput(data, "modelId", int)
    model = getModel(phaseId, modelId)
    filePath = model.model
    try:
        if not os.path.isfile(filePath):
            return {"isSuccess": False, "message": "File not found"}, 404
        absolutePath = os.path.abspath(filePath)
        return send_file(absolutePath, as_attachment=False)
    except Exception as error:
        return {"isSuccess": False, "message": f"Could not retrieve file: {str(error)}"}, 500
    
# Add file to database
@route("/upload/addFile", methods=['POST'])
def uploadFile(role = [TECHNICIAN, DOCTOR, ADMIN]):
    checkPermission(expectedRole=role)
    dbSession = getDBSession()
    uploadFolder = app.config.get('UPLOAD_3D_FOLDER')
    phaseId = request.form.get('phaseId')
    file = request.files.get('file')
    try:
        if not uploadFolder:
            return {'error': 'UPLOAD_3D_FOLDER is not configured.'}, 500
        if not os.path.exists(uploadFolder):
            os.makedirs(uploadFolder)

        savePath = os.path.join(uploadFolder, file.filename)
        model: PhaseModel = PhaseModel().fromDict({
            "phaseId": phaseId,
            "model": savePath
        })

        existedModel = getModel(phaseId, modelName = file.filename)
        if (existedModel or os.path.exists(savePath)):
            if os.path.exists(savePath):
                os.remove(savePath)
            if existedModel:
                dbSession.drop(existedModel)
        if (dbSession.insert(model)):
            file.save(savePath)
            return {'isSuccess': True, 'message': f'File is successully saved at {savePath}'}, 200
        else:
            return {'isSuccess': False, 'message': 'Failed to save file.'}, 500
    except Exception as error:
        return {'error': f'Could not save file: {str(error)}'}, 500