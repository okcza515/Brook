from flask import Flask, request, session
from flask_session import Session
from brook.model.Project import Project
from brook.model.ProjectMember import ProjectMember
from brook.model.TaskMember import TaskMember

from brook.util.DatabaseUtil import getDBSession
from App_init import app
from xerial.DateTimeColumn import DateTimeColumn
from datetime import datetime #Datetime mockup

        

class ProjectHandler:
    def __init__(self):
        self.session = getDBSession()
            
    def getAllProject(self):
        projectList: list[Project] = self.session.select(Project, "")
        return [i.toDict() for i in projectList]
    
    
    def getProjectByID_backend(self, projectID):
        print(f"Executing query to check for project: {projectID}")
        existing_project: list[Project] = self.session.select(Project, "WHERE id = ? ",parameter= [projectID])
        print(f"Query result for {projectID}: {existing_project}")
        
        return existing_project
    
    def getProjectByID_frontend(self):
        data = request.get_json()  # Parse the incoming JSON data
        projectID = int(data.get('projectID', None))
        existing_project = self.getProjectByID_backend(projectID)
        
        return [i.toDict() for i in existing_project]
        
    def getProjectByCreatorID(self):
        #list all project of the creatorID
        clause = "WHERE createdByUserID=?"
        params = [request.get_json().get('creatorID', None)]
        print(f"Executing query to check for project of the creatorID: {params}")

        projectList: list[Project] = self.session.select(Project, clause, parameter=params)
        return [i.toDict() for i in projectList]
    
    def getProjectByPatientID(self):
        #list all project of the patientID
        clause = "WHERE patientID=?"
        params = [request.get_json().get('patientID', None)]
        print(f"Executing query to check for project of the patientID: {params}")

        projectList: list[Project] = self.session.select(Project, clause, parameter=params)
        return [i.toDict() for i in projectList]
    
    def getProjectByProjectName(self):
        #list all project of the projectID
        clause = "WHERE projectName=?"
        params = [request.get_json().get('projectName', None)]
        print(f"Executing query to check for project of the projectName: {params}")

        projectList: list[Project] = self.session.select(Project, clause, parameter=params)
        return [i.toDict() for i in projectList]

    
    def getProjectMember_backend(self, projectID, userID):
        clause = "WHERE projectID=? AND userID=?"
        params = [projectID, userID]
        print(f"Executing query to check for project member: {projectID} {userID}")
        existing_project_member: list[ProjectMember] = self.session.select(ProjectMember, clause, parameter=params, limit=1)
        print(f"Query result for {projectID} {userID}: {existing_project_member}")
        
        return existing_project_member
    
    def getProjectMember_frontend(self):
        data = request.get_json()  # Parse the incoming JSON data
        projectID = int(data.get('projectID', None))
        userID = int(data.get('userID', None))
        existing_project_member = self.getProjectMember_backend(projectID, userID)
        
        return [i.toDict() for i in existing_project_member]
    
    def addProjectMember(self):
        data = request.get_json()  # Parse the incoming JSON data
        projectIdInput = int(data.get('projectID', None))
        userIdInput = int(data.get('userID', None))
        
        #check if the project exists
        if (self.getProjectByID_backend(projectIdInput) == []):
            return {'isSuccess': False, 'message': 'The project doesnt exist!'}
        else:
            #if the project exists, check if the project member already exists
            if (self.getProjectMember_backend(projectIdInput, userIdInput) != []):
                return {'isSuccess': False, 'message': 'The project member already exists!'}
            else:
                new_project_member = ProjectMember().fromDict({
                  "userID": userIdInput,          # Assign projet to the user, 
                  "projectID": projectIdInput,
                  "isMember": 1
                })
                                
                if (session.insert(new_project_member)):  # Checks if the inserting is success
                    return{'isSuccess': True, 'message': 'Add project member successfully!'}
                else:
                    return {'isSuccess': False, 'message': 'Add project member failed!'}
                
    def deleteProjectMember(self):
        data = request.get_json()  # Parse the incoming JSON data
        projectIdInput = int(data.get('projectID', None))
        userIdInput = int(data.get('userID', None))
        
        existing_project_member = self.getProjectMember_backend(projectIdInput)

        if (existing_project_member == []):
            return {'isSuccess': False, 'message': 'The project member doesnt exist!'}
        else:
            if(self.self.session.select(TaskMember, f"WHERE projectID={projectIdInput} AND userID={userIdInput}") != []):
                #if the person is doing some tasks, set their "isMember" status to 0 as in "WAS_MEMBER" (but still keeping them in the project)
                existing_project_member[0].isMember = 0
                if (self.session.update(existing_project_member[0])):  # Checks if the updating is success
                    return{'isSuccess': True, 'message': 'Remove project member successfully! (Kept history)'}
                else:
                    return {'isSuccess': False, 'message': 'Remove project member failed!'}    
            else:
                #if the person is doing nothing, delete the project member right away
                if (self.session.drop(existing_project_member[0])):  # Checks if the deleting is success
                    return{'isSuccess': True, 'message': 'Remove project member successfully! (removed right away!)'}
                else:
                    return {'isSuccess': False, 'message': 'Remove project member failed!'}
                   
    def createProject(self):
        data = request.get_json()  # Parse the incoming JSON data
        projectNameInput = data.get('projectName', None)
        descriptionInput = data.get('description', None)
        patientIdInput = int(data.get('patientID', None))
        priorityInput = int(data.get('priority', None))
        createdByUserIdInput = int(data.get('createdByUserID', None))
        
        startDateTimeInput = DateTimeColumn().getNowString() # this data is not fetched from the input form

        
        print(f"get form: {projectNameInput} {descriptionInput} {patientIdInput} {priorityInput} {createdByUserIdInput} {startDateTimeInput}")
                
        new_project = Project().fromDict({
            "projectName": projectNameInput,
            "description": descriptionInput,
            "patientID": patientIdInput,
            "priority": priorityInput,
            "createdByUserID": createdByUserIdInput
          })
                
        if (self.session.insert(new_project)):  # Checks if the inserting is success
            return{'isSuccess': True, 'message': 'Create project successfully!'}
        else:
            return {'isSuccess': False, 'message': 'Create project failed!'}  
            
    def editProject(self):
        # Only change detail of the project, but cannot change the case of the project (only delete the project then create a new one at another case)
        data = request.get_json()  # Parse the incoming JSON data
        projectIdInput = int(data.get('projectID', None))
        projectNameInput = data.get('projectName', None)
        descriptionInput = data.get('description', None)
        priorityInput = int(data.get('priority', None))
        statusInput = int(data.get('status', None))
        completedDateTimeInput = data.get('completedDateTime', None)

        print(f"Executing query to check for project: {projectIdInput}")
        projectToEdit: list[Project] = self.session.selectByID(Project, ID= projectIdInput)
        print(f"Query result for {projectIdInput}: {projectToEdit}")

        
        if (projectToEdit == []):
            return {'isSuccess': False, 'message': 'The project doesnt exist for editing!'}
        else:
            projectToEdit[0].projectName = projectNameInput
            projectToEdit[0].description = descriptionInput
            projectToEdit[0].priority = priorityInput
            projectToEdit[0].status = statusInput
            projectToEdit[0].completedDateTime = completedDateTimeInput
  
            if(self.session.update(projectToEdit[0])):
                return {'isSuccess': True, 'message': 'Edit project successful!'}
            else:  
                return {'isSuccess': False, 'message': 'Edit project failed!'}
    
    def deleteProject(self):
        data = request.get_json()  # Parse the incoming JSON data
        projectIdInput = int(data.get('projectID', None))                
        projectToDelete = self.session.select(Project,"WHERE id= ?",parameter=[projectIdInput])
        
        if (projectToDelete == []):
            return {'isSuccess': False, 'message': 'The project doesnt exist for deleting!'}
        else:
            if(self.session.drop(projectToDelete[0])):
                return{'isSuccess': True, 'message': 'Delete Project successful!'}
            else:
                return {'isSuccess': False, 'message': 'Delete Project failed!'}
