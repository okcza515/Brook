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
    taskName = StringColumn(length=128, isNotNull=True)
    description = StringColumn(length=-1)
    # projectID = IntegerColumn(foreignKey="Project.id", isIndex=True, isNotNull=True)
    # assignTo = IntegerColumn(foreignKey="User.id", isIndex=True, isNotNull=True)
    # diagnosingCaseID = IntegerColumn(foreignKey="DiagnosingCase.id", isIndex=True, isNotNull=True)
    projectID = IntegerColumn(foreignKey="Project.id", isIndex=True)
    assignTo = IntegerColumn(foreignKey="User.id", isIndex=True)
    diagnosingCaseID = IntegerColumn(foreignKey="DiagnosingCase.id", isIndex=True)
    completedAt = DateTimeColumn() 
    createdAt = DateTimeColumn(isNotNull=True)
    updatedAt = DateTimeColumn()
    isSubTask = IntegerColumn(isNotNull=True, default=0)
    parentTaskId= IntegerColumn(foreignKey="Task.id")
    priority = IntegerColumn(enum=TaskPriority, isNotNull=True, default=1) 
    status = IntegerColumn(enum=TaskStatus, isNotNull=True, default=1)

    subTasks = Children(reference="Task.parentTaskId")
    assignedUsers = Children(reference="User.id") 
