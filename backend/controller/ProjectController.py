from flask import Flask, request, session
from flask_session import Session
from brook.model.Project import Project
from brook.model.ProjectMember import ProjectMember
from brook.model.TaskMember import TaskMember
from brook.model.Task import Task

from brook.util.DatabaseUtil import getDBSession
from xerial.DateTimeColumn import DateTimeColumn
from datetime import datetime #Datetime mockup
from brook.util.Router import route

        
# test already 1076 paramet !pass 
@route("/project/getAllProject")
def getAllProject():
    session = getDBSession()
    projectList: list[Project] = session.select(Project, "")
    return [i.toDict() for i in projectList]
    
def getProjectByID_backend(projectID):
    session = getDBSession()
    print(f"Executing query to check for project: {projectID}")
    existing_project: list[Project] = session.select(Project, "WHERE id = ? ",parameter= [projectID])
    print(f"Query result for {projectID}: {existing_project}")
        
    return existing_project


# test already 1076 paramet !pass
@route("/project/getProjectByID")
def getProjectByID_frontend():
    data = request.get_json()  # Parse the incoming JSON data
    projectID = int(data.get('projectID', None))
    existing_project = getProjectByID_backend(projectID)
        
    return [i.toDict() for i in existing_project]

@route("/project/getProjectByProjectName")
def getProjectByProjectName():
    session = getDBSession()
    #list all project of the projectID
    clause = "WHERE projectName=?"
    params = [request.get_json().get('projectName', None)]
    print(f"Executing query to check for project of the projectName: {params}")

    projectList: list[Project] = session.select(Project, clause, parameter=params)
    return [i.toDict() for i in projectList]


def getProjectMember_backend(projectID, userID):
    session = getDBSession()
    clause = "WHERE projectID=? AND userID=?"
    params = [projectID, userID]
    print(f"Executing query to check for project member: {projectID} {userID}")
    existing_project_member: list[ProjectMember] = session.select(ProjectMember, clause, parameter=params, limit=1)
    print(f"Query result for {projectID} {userID}: {existing_project_member}")
        
    return existing_project_member

@route("/project/getProjectMember")    
def getProjectMember_frontend():
    data = request.get_json()  # Parse the incoming JSON data
    projectID = int(data.get('projectID', None))
    userID = int(data.get('userID', None))
    existing_project_member = getProjectMember_backend(projectID, userID)
        
    return [i.toDict() for i in existing_project_member]

@route("/project/addProjectMember", methods=["POST"])
def addProjectMember():
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    projectIdInput = int(data.get('projectID', None))
    userIdInput = int(data.get('userID', None))
        
    #check if the project exists
    if (getProjectByID_backend(projectIdInput) == []):
        return {'isSuccess': False, 'message': 'The project doesnt exist!'}
    else:
        #if the project exists, check if the project member already exists
        if (getProjectMember_backend(projectIdInput, userIdInput) != []):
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
                
@route("/project/deleteProjectMember", methods=["POST"])
def deleteProjectMember():
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    projectIdInput = int(data.get('projectID', None))
    userIdInput = int(data.get('userID', None))
        
    #existing_project_member = self.getProjectMember_backend(projectIdInput)
    existing_project_member = getProjectMember_backend(projectIdInput)

    if (existing_project_member == []):
        return {'isSuccess': False, 'message': 'The project member doesnt exist!'}
    else:
        if(session.select(TaskMember, f"WHERE projectID={projectIdInput} AND userID={userIdInput}") != []):
            #if the person is doing some tasks, set their "isMember" status to 0 as in "WAS_MEMBER" (but still keeping them in the project)
            existing_project_member[0].isMember = 0
            if (session.update(existing_project_member[0])):  # Checks if the updating is success
                return{'isSuccess': True, 'message': 'Remove project member successfully! (Kept history)'}
            else:
                return {'isSuccess': False, 'message': 'Remove project member failed!'}    
        else:
            #if the person is doing nothing, delete the project member right away
            if (session.drop(existing_project_member[0])):  # Checks if the deleting is success
                return{'isSuccess': True, 'message': 'Remove project member successfully! (removed right away!)'}
            else:
                return {'isSuccess': False, 'message': 'Remove project member failed!'}

# test already 1076 paramet !pass 
@route("/project/createProject", methods=["POST"])
def createProject():
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    caseIdInput = int(data.get('caseID', None))
    projectNameInput = data.get('projectName', None)
    descriptionInput = data.get('description', None)
    priorityInput = int(data.get('priority', None))
        
    startDateTimeInput = DateTimeColumn().getNowString() # this data is not fetched from the input form, but created at the backend

        
    print(f"get form: {caseIdInput} {projectNameInput} {descriptionInput} {priorityInput} {startDateTimeInput}")
                
    new_project = Project().fromDict({
        "caseID": caseIdInput,
        "projectName": projectNameInput,
        "description": descriptionInput,
        "priority": priorityInput,
        "startDateTime": startDateTimeInput
    })
                
    if (session.insert(new_project)):  # Checks if the inserting is success
        return{'isSuccess': True, 'message': 'Create project successfully!'}
    else:
        return {'isSuccess': False, 'message': 'Create project failed!'}  


# test already 1076 paramet !pass 
@route("/project/editProject", methods=["POST"])
def editProject():
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    projectIdInput = int(data.get('projectID', None))
    projectNameInput = data.get('projectName', None)
    descriptionInput = data.get('description', None)
    priorityInput = int(data.get('priority', None))
    statusInput = int(data.get('status', None))
    isCompleted = int(data.get('isComplete', None))

    print(f"get form: {projectIdInput} {projectNameInput} {descriptionInput} {priorityInput} {statusInput} {isCompleted}")
        
    if (isCompleted == 1):
        completedDateTimeInput = DateTimeColumn().getNowString()
    else:
        completedDateTimeInput = None

    print(f"Executing query to check for project: {projectIdInput}")
    projectToEdit: list[Project] = session.selectByID(Project, ID= projectIdInput)
    print(f"Query result for {projectIdInput}: {projectToEdit}")

        
    if (projectToEdit == []):
        return {'isSuccess': False, 'message': 'The project doesnt exist for editing!'}
    else:
        projectToEdit[0].projectName = projectNameInput
        projectToEdit[0].description = descriptionInput
        projectToEdit[0].priority = priorityInput
        projectToEdit[0].status = statusInput
        if (isCompleted == 1):
            projectToEdit[0].completedDateTime = completedDateTimeInput
        if(session.update(projectToEdit[0])):
            return {'isSuccess': True, 'message': 'Edit project successful!'}
        else:  
            return {'isSuccess': False, 'message': 'Edit project failed!'}

# test already 1076 paramet !pass 
@route("/project/deleteProjectByID", methods=["DELETE"])
def deleteProjectByID():
    session = getDBSession()
    data = request.get_json()  # Parse the incoming JSON data
    projectIdInput = int(data.get('projectID', None))                
    projectToDelete = session.select(Project,"WHERE id= ?",parameter=[projectIdInput])
        
    if (projectToDelete == []):
        return {'isSuccess': False, 'message': 'The project doesnt exist for deleting!'}

    print(session.drop(projectToDelete[0]))
    if(session.drop(projectToDelete[0])):
            return{'isSuccess': True, 'message': 'Delete Project successful!'}
    else:
        #check if there is task(s) in this project, if there is, do not delete
        # if (session.select(Task,"WHERE projectID= ?",parameter=[projectIdInput]) != []):
        #     return {'isSuccess': False, 'message': 'The project has task(s), cannot delete!'}
        # if(session.drop(projectToDelete[0])):
        #     return{'isSuccess': True, 'message': 'Delete Project successful!'}
        # else:
        return {'isSuccess': False, 'message': 'Delete Project failed!'}