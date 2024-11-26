from flask import Flask, request, jsonify, send_file, abort
from flask import current_app as app
from brook.util.Router import route
from brook.util.DatabaseUtil import getDBSession
from brook.model.Phase import Phase
from brook.model.PhaseModel import PhaseModel
from brook.util.InputValidation import validateInput
import os

# get all files by phaseId
@route("/upload/getAllFileByPhaseId", methods=["GET"])
def getAllFileByPhaseId():
    dbSession = getDBSession()
    phaseId = request.args.get("phaseId", type=int)
    if phaseId is None:
        return {'isSuccess': False, 'message': 'phaseId is required'}, 400
    try: 
        modelList: list[PhaseModel] = dbSession.select(PhaseModel, 'WHERE phaseid = ?', parameter = [phaseId])
    except:
        return {"isSuccess": False, "message": "Select User failed(dbSession.select error)!"}, 404
    
    modelList: list[PhaseModel] = [i.model for i in modelList]
    return {"isSuccess": True, "data": modelList}, 200

# Get the file by path (TO BE FIXED)
@route("/upload/getFile", methods=["GET"])
def getFile():
    filePath = request.args.get("filePath")
    
    if not filePath:
        return {"isSuccess": False, "message": "filePath is required"}, 400

    try:
        if not os.path.isfile(filePath):
            return {"isSuccess": False, "message": "File not found"}, 404

        return send_file(filePath, as_attachment=True)
    except Exception as error:
        return {"isSuccess": False, "message": f"Could not retrieve file: {str(error)}"}, 500

# Add file to database
@route("/upload/addFile", methods=['POST'])
def uploadFile():
    dbSession = getDBSession()

    try:
        uploadFolder = app.config.get('UPLOAD_3D_FOLDER')
        print(uploadFolder)
        if not uploadFolder:
            return {'error': 'UPLOAD_3D_FOLDER is not configured.'}, 500
        if not os.path.exists(uploadFolder):
            os.makedirs(uploadFolder)

        file = request.files.get('file')
        savePath = os.path.join(uploadFolder, file.filename)
        
        phase = dbSession.select(Phase, 'WHERE id = ?', parameter = [1], limit = 1) # mocked up
        print(f'PhaseId: {phase[0].id}')
        model = PhaseModel().fromDict({
            "phaseId": phase[0].id,
            "model": savePath
        })
        if (dbSession.insert(model)):
            file.save(savePath)
            return {'isSuccess': True, 'message': f'File is successully saved at {savePath}'}, 200
        else:
            return {'isSuccess': False, 'message': 'Failed to save file.'}, 500
    except Exception as error:
        return {'error': f'Could not save file: {str(error)}'}, 500