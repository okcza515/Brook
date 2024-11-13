from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.Children import Children
from xerial.DateTimeColumn import DateTimeColumn
from xerial.IntegerColumn import IntegerColumn
from brook.model.Priority import TaskPriority
from brook.model.Status import TaskStatus


@REGISTER
class Task (Record):
    name = StringColumn(length=128, isNotNull=True)
    description = StringColumn(length=-1)
    projectID = IntegerColumn(foreignKey="Project.id", isIndex=True, isNotNull=True)
    assignTo = IntegerColumn(foreignKey="User.id", isIndex=True, isNotNull=True)
    diagnosingCaseID = IntegerColumn(foreignKey="DiagnosingCase.id", isIndex=True, isNotNull=True)
    completedAt = DateTimeColumn() 
    createdAt = DateTimeColumn(isNotNull=True)
    updatedAt = DateTimeColumn()
    referenceTaskID = IntegerColumn(foreignKey="Task.id")
    priority = IntegerColumn(enum=TaskPriority, isNotNull=True, default=1) 
    status = IntegerColumn(enum=TaskStatus, isNotNull=True, default=1)

    referenceTask = Children(reference="Task.referenceTaskID")
    assignedUser = Children(reference="User.id") 
    project = Children(reference="Project.id") 
    diagnosingCase = Children(reference="DiagnosingCase.id")
