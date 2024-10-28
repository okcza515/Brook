from flask import Flask, request, session
from flask_session import Session
from brook.model.DiagnosingCase import DiagnosingCase
from brook.model.Task import Task
from brook.model.TaskMember import TaskMember

from brook.util.DatabaseUtil import getDBSession
from App_init import app
        

class CaseHandler:
    def __init__(self):
        self.session = getDBSession()
        print(self.session)
                        
    def getAllCase(self):
        caseList: list[DiagnosingCase] = self.session.select(DiagnosingCase, "")
        return [i.toDict() for i in caseList]
          
    def getCaseByUserInCharge(self):
        data = request.get_json()  # Parse the incoming JSON data
        userIdInput = int(data.get('userID', None))
        
        # get cases that the user has responsible for(which is doctor's case)
        clause = "WHERE doctor_userID=?"
        params = [userIdInput]
        print(f"Executing query to check for case of the user(doctor): {userIdInput}")
        caseList: list[DiagnosingCase] = self.session.select(DiagnosingCase, clause, parameter=params, isRelated=True)
        return [i.toDict() for i in caseList]
        
    def getCaseByID_backend(self, caseID):
        print(f"Executing query to check for case: {caseID}")
        existing_case: list[DiagnosingCase] = self.session.select(DiagnosingCase, "WHERE id =?", parameter=[caseID])
        print(f"Query result for {caseID}: {existing_case}")
        return existing_case
        
    def getCaseByID_frontend(self):
        data = request.get_json()  # Parse the incoming JSON data
        caseIDInput = int(data.get('caseID', None))
        existing_case = self.getCaseByID_backend(caseIDInput)
        return [i.toDict() for i in existing_case]
    
    def createCase(self):
        data = request.get_json()  # Parse the incoming JSON data
        projectIdInput = int(data.get('projectID', None))
        diagnosisDescriptionInput = data.get('diagnosisDescription', None)
        priorityInput = int(data.get('priority', None))
        doctor_userID_Input = int(data.get('doctor_userID', None))
        
        print(f"get form: {projectIdInput} {diagnosisDescriptionInput} {priorityInput} {doctor_userID_Input}")
                
        new_case = DiagnosingCase().fromDict({
            "projectID": projectIdInput,
            "diagnosisDescription": diagnosisDescriptionInput,
            "priority": priorityInput,
            "doctor_userID": doctor_userID_Input
            })
        print(self.session.insert(new_case))
        if ():  # Checks if the inserting is success
            return{'isSuccess': True, 'message': 'Create case successfully!'}
        else:
            return {'isSuccess': False, 'message': 'Create case failed!'}  

    def editCase(self):
        #edit details of the case, but not the member
        
        data = request.get_json()  # Parse the incoming JSON data
        caseIdInput = int(data.get('caseID', None))
        diagnosisDescriptionInput = data.get('diagnosisDescription', None)
        projectIdInput = int(data.get('projectID', None))
        priorityInput = int(data.get('priority', None))
        statusInput = int(data.get('status', None))
        doctor_userID_Input = int(data.get('doctor_userID', None))
        
        print(f"get form: {caseIdInput} {diagnosisDescriptionInput} {projectIdInput} {priorityInput} {statusInput} {doctor_userID_Input}")
        
        caseToEdit = self.getCaseByID_backend(caseIdInput)
        print(caseToEdit)
                
        if (caseToEdit == []):
            return {'isSuccess': False, 'message': 'The case doesnt exist for editing!'}
        else:
            caseToEdit[0].diagnosisDescription = diagnosisDescriptionInput
            caseToEdit[0].projectID = projectIdInput
            caseToEdit[0].priority = priorityInput
            caseToEdit[0].status = statusInput
            
            if(self.session.update(caseToEdit[0]) == None): #รอถาม อจ เรื่อง update
                return {'isSuccess': True, 'message': 'Edit case successful!'}
            else:
                return {'isSuccess': False, 'message': 'Edit case failed!'}
    
    def deleteCase(self):
        data = request.get_json()  # Parse the incoming JSON data
        caseIdInput = int(data.get('caseID', None))
        
        caseToDelete = self.getCaseByID_backend(caseIdInput)
        if (caseToDelete == []):
            return {'isSuccess': False, 'message': 'The case doesnt exist for deleting!'}
        
        #check if any member is doing any task of this caseID
        Task_and_Member_Mapper: list[TaskMember] = self.session.select(TaskMember, "WHERE caseID= ?",parameter=[caseIdInput])
        if(Task_and_Member_Mapper != []):
            # then delete the task
            for Task_and_Member_Pair in Task_and_Member_Mapper:
                # delete the task
                task: list[Task] = self.session.selectByID(Task, ID= Task_and_Member_Pair.taskID)
                if (task != []):
                    self.session.drop(task[0])
                
                # then delete the task-member mapper so that the member is no longer doing this task
                self.session.drop(Task_and_Member_Pair)
                        
        
        if(self.session.drop(caseToDelete[0])): #No Response รอถาม อจ
            return{'isSuccess': True, 'message': 'Delete Case successful!'}
        else:
            return {'isSuccess': False, 'message': 'Delete Case failed!'}
            
