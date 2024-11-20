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
    phaseId = IntegerColumn(foreignKey="Phase.id", isIndex=True, isNotNull=True)
    assignTo = IntegerColumn(foreignKey="User.id", isIndex=True, isNotNull=True)
    diagnosingCaseId = IntegerColumn(foreignKey="DiagnosingCase.id", isIndex=True, isNotNull=True)
    completedAt = DateTimeColumn() 
    createdAt = DateTimeColumn(isNotNull=True)
    updatedAt = DateTimeColumn()
    referenceTaskId = IntegerColumn(foreignKey="Task.id")
    priority = IntegerColumn(enum=TaskPriority, isNotNull=True, default=1) 
    status = IntegerColumn(enum=TaskStatus, isNotNull=True, default=1)

    referenceTask = Children(reference="Task.referenceTaskId")
    assignedUser = Children(reference="User.id") 
    phase = Children(reference="Phase.id") 
    diagnosingCase = Children(reference="DiagnosingCase.id")
