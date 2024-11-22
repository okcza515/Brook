from flask import Flask, request, jsonify
from flask import current_app as app
from brook.util.Router import route
from brook.util.DatabaseUtil import getDBSession
from brook.model.Phase import Phase
from brook.model.PhaseModel import PhaseModel
from brook.util.InputValidation import validateInput
import os

@route("/upload/getAllFileByPhaseId")
def getAllFileByPhaseId():
    dbSession = getDBSession()
    data = request.get_json()
    try:
        phaseId = validateInput(data, 'phaseId', int)
    except Exception as error:
        return {'isSuccess': False, 'message': str(error)}, 500
    try: 
        modelList: list[PhaseModel] = dbSession.select(PhaseModel, 'WHERE phaseid = ?', parameter = [phaseId])
    except:
        return {"isSuccess": False, "message": "Select User failed(dbSession.select error)!"}, 404
    
    modelList: list[PhaseModel] = [i.model for i in modelList]
    return modelList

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