from flask import Flask, request, session
from flask_session import Session
from brook.model.Project import Project
from brook.model.ProjectMember import ProjectMember
from brook.model.Doctor import Doctor

from brook.util.DatabaseUtil import getDBSession
from App_init import app
        

class ProjectHandler:
    def __init__(self):
        self.session = getDBSession()
        
    def projectExists(self, projectID):
        clause = "WHERE id=?"
        params = [projectID]
        print(f"Executing query to check for project: {projectID}")
        existing_project = self.session.select(Project, clause, parameter=params, limit=1)
        print(f"Query result for {projectID}: {existing_project}")
        
        return existing_project != []
    
    def ProjectMemberExists(self, projectID, doctorID):
        clause = "WHERE project=? AND doctor=?"
        params = [projectID, doctorID]
        print(f"Executing query to check for project member: {projectID} {doctorID}")
        existing_project_member = self.session.select(ProjectMember, clause, parameter=params, limit=1)
        print(f"Query result for {projectID} {doctorID}: {existing_project_member}")
        
        return existing_project_member != []
    
    def addProjectMember(self, projectID, doctorID):
        #check if the project exists
        if (not self.projectExists(projectID)):
            return {'isSuccess': False, 'message': 'The project doesnt exist!'}
        else:
            #if the project exists, check if the project member already exists
            if (self.ProjectMemberExists(projectID, doctorID)):
                return {'isSuccess': False, 'message': 'The project member already exists!'}
            else:
                new_project_member = ProjectMember().fromDict({
                  "doctor": doctorID,          # Assign project to the doctor
                  "project": projectID,
                })
                
                inserted_project_member = session.insert(new_project_member) #Add new project member to the session
                
                if (inserted_project_member):  # Checks if the inserting is success
                    return{'isSuccess': True, 'message': 'Add project member successfully!'}
                else:
                    return {'isSuccess': False, 'message': 'Add project member failed!'}
                
    def removeProjectMember(self, projectID, doctorID):
        clause = "WHERE project=? AND doctor=?"
        params = [projectID, doctorID]
        print(f"Executing query to check for project member: {projectID} {doctorID}")
        existing_project_member = self.session.select(ProjectMember, clause, parameter=params, limit=1)
        print(f"Query result for {projectID} {doctorID}: {existing_project_member}")

        if (existing_project_member == []):
            return {'isSuccess': False, 'message': 'The project member doesnt exist!'}
        else:
            deleted_project_member = self.session.drop(existing_project_member[0])
            if (deleted_project_member):  # Checks if the deleting is success
                return{'isSuccess': True, 'message': 'Remove project member successfully!'}
            else:
                return {'isSuccess': False, 'message': 'Remove project member failed!'}
        
    def createProject(self, caseID, description, priority,startDate,closeDate):
        
        new_project = Project().fromDict({
          "case": caseID,          # Assign project to the case
          "description": description,
          "priority":  priority,
          "startDate": startDate,
          "closeDate": closeDate,
        })
        
        inserted_project = session.insert(new_project) #Add new project to the session
        
        if (inserted_project):  # Checks if the inserting is success
            return{'isSuccess': True, 'message': 'Create project successfully!'}
        else:
            return {'isSuccess': False, 'message': 'Create project failed!'}  
                
    def handleCreateProjectRequest(self):
        data = request.get_json()  # Parse the incoming JSON data
        projectID = int(data.get('projectID', None))
        description = data.get('description', None)
        priority = int(data.get('priority', None))
        startDate = data.get('startDate', None)
        closeDate = data.get('closeDate', None)
        
        print(f"get form: {projectID} {priority} {description} {startDate} {closeDate}")
        created_project = self.createProject(projectID, description, priority, startDate, closeDate)
        return created_project

    def getAllProject(self):
        projectList: list[Project] = self.session.select(Project, "")
        return [i.toDict() for i in projectList]
        
    def getProjectByDoctor(self, doctorID):
        #list all project of the doctor
        clause = "WHERE doctor=?"
        params = [doctorID]
        print(f"Executing query to check for project of the doctor: {doctorID}")

        projectList: list[Project] = self.session.select(Project, clause, parameter=params)
        return [i.toDict() for i in projectList]
            
    def handleEditProjectRequest(self):
        # Only change detail of the project, but cannot change the case of the project (only delete the project then create a new one at another case)
        data = request.get_json()  # Parse the incoming JSON data
        projectIdInput = int(data.get('projectID', None))
        descriptionInput = data.get('description', None)
        priorityInput = int(data.get('priority', None))
        startDateInput = data.get('startDate', None)
        closeDateInput = data.get('closeDate', None)
        
        print(f"get form: {projectIdInput} {descriptionInput} {priorityInput} {startDateInput} {closeDateInput}")
        
        if (not self.projectExists(projectIdInput)):
            return {'isSuccess': False, 'message': 'The project doesnt exist for editing!'}
        else:
            projectToEdit = self.session.selectByID(Project, ID= projectIdInput)
            projectToEdit.description = descriptionInput
            projectToEdit.priority = priorityInput
            projectToEdit.startDate = startDateInput
            projectToEdit.closeDate = closeDateInput
            if(self.session.update(projectToEdit)):
                return {'isSuccess': True, 'message': 'Edit project successful!'}
            else:  
                return {'isSuccess': False, 'message': 'Edit project failed!'}
    
    def handleDeleteProjectRequest(self):
        data = request.get_json()  # Parse the incoming JSON data
        projectIdInput = int(data.get('projectID', None))                
        projectToDelete = self.session.selectByID(Project, ID= projectIdInput)
        print(f"projectToDelete: {projectToDelete}")
        
        if(self.session.drop(projectToDelete)):
            return{'isSuccess': True, 'message': 'Delete Project successful!'}
        else:
            return {'isSuccess': False, 'message': 'Delete Project failed!'}
