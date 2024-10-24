from flask import Flask, request, session
from flask_session import Session
from brook.model.DiagnosingCase import DiagnosingCase

from brook.util.DatabaseUtil import getDBSession
from App_init import app
        

class CaseHandler:
    def __init__(self):
        self.session = getDBSession()
                
    def createCase(self, doctorID, patientID, description,startDate,closeDate):
        new_case = DiagnosingCase().fromDict({
          "doctor": doctorID,          # Ensure that the keys match the model's attributes
          "patient": patientID,
          "description": description,
          "startDate": startDate,
          "closeDate": closeDate,
          "status": 1   # When create the case, the default status is 1 as in progress
        })
        
        inserted_case = session.insert(new_case) #Add new case to the session
        
        if (inserted_case):  # Checks if the inserting is success
            return{'isSuccess': True, 'message': 'Create case successfully!'}
        else:
            return {'isSuccess': False, 'message': 'Create case failed!'}  
                
    def handleCreateCaseRequest(self):
        data = request.get_json()  # Parse the incoming JSON data
        doctor = int(data.get('doctor', None))
        patient = int(data.get('patient', None))
        description = data.get('description', None)
        startDate = data.get('startDate', None)
        closeDate = data.get('closeDate', None)
        
        print(f"get form: {doctor} {patient} {description} {startDate} {closeDate}")
                
        return self.createCase(doctor, patient, description, startDate, closeDate)

    def getAllCase(self):
        caseList: list[DiagnosingCase] = self.session.select(DiagnosingCase, "")
        return [i.toDict() for i in caseList]
        
    def getCaseByDoctor(self, doctorID):
        #list all case of the doctor
        clause = "WHERE doctor=?"
        params = [doctorID]
        print(f"Executing query to check for case of the doctor: {doctorID}")

        caseList: list[DiagnosingCase] = self.session.select(DiagnosingCase, clause, parameter=params)
        return [i.toDict() for i in caseList]
    
    def getCaseByPatient(self, patientID):
        clause = "WHERE patient=?"
        params = [patientID]
        print(f"Executing query to check for case of the doctor: {patientID}")

        caseList: list[DiagnosingCase] = self.session.select(DiagnosingCase, clause, parameter=params)
        return [i.toDict() for i in caseList]
    
    def caseExists(self, caseID):
        clause = "WHERE id=?"
        params = [caseID]
        print(f"Executing query to check for case: {caseID}")
        existing_case = self.session.select(DiagnosingCase, clause, parameter=params, limit=1)
        print(f"Query result for {caseID}: {existing_case}")
        
        return existing_case != []
    
    def handleEditCaseRequest(self):
        data = request.get_json()  # Parse the incoming JSON data
        caseIdInput = int(data.get('caseID', None))
        doctorIdInput = int(data.get('doctor', None))
        patientIdInput = int(data.get('patient', None))
        descriptionInput = data.get('description', None)
        startDateInput = data.get('startDate', None)
        closeDateInput = data.get('closeDate', None)
        statusInput = int(data.get('status', None))
        
        print(f"get form: {caseIdInput} {doctorIdInput} {patientIdInput} {descriptionInput} {startDateInput} {closeDateInput} {statusInput}")        

        if (not self.caseExists(caseIdInput)):
            return {'isSuccess': False, 'message': 'The case doesnt exist for editing!'}
        else:
            caseToEdit = self.session.selectByID(DiagnosingCase, ID= caseIdInput)
            caseToEdit.doctor = doctorIdInput
            caseToEdit.patient = patientIdInput
            caseToEdit.description = descriptionInput
            caseToEdit.startDate = startDateInput
            caseToEdit.closeDate = closeDateInput
            caseToEdit.status = statusInput
            if(self.session.update(caseToEdit)):
                return {'isSuccess': True, 'message': 'Edit case successful!'}
            else:
                return {'isSuccess': False, 'message': 'Edit case failed!'}
    
    def handleDeleteCaseRequest(self):
        data = request.get_json()  # Parse the incoming JSON data
        caseIdInput = int(data.get('caseID', None))                
        caseToDelete = self.session.selectByID(DiagnosingCase, ID= caseIdInput)
        print(f"caseToDelete: {caseToDelete}")
        
        if(self.session.drop(caseToDelete)):
            return{'isSuccess': True, 'message': 'Delete Case successful!'}
        else:
            return {'isSuccess': False, 'message': 'Delete Case failed!'}
