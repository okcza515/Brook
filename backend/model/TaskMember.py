from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.DateColumn import DateColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children


@REGISTER
class TaskMember (Record):
    __is_mapper__ = True
 
    userID = IntegerColumn(foreignKey='User.id', isIndex=True)
    taskID = IntegerColumn(foreignKey='Task.id', isIndex=True)
    
    # this projectID/caseID is for checking if project member is now doing some task
    # to be more easy and readable than using some kind of join table query like this:
        # SELECT userID FROM ProjectMember INNER JOIN TaskMember ON ProjectMember.userID = TaskMember.userID
        # which Xerial is not designed for query like this
    projectID = IntegerColumn(foreignKey="Project.id",isIndex=True) 
    caseID = IntegerColumn(foreignKey="DiagnosingCase.id",isIndex=True)
