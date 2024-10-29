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
    name = StringColumn(length=128,isNotNull=True)
    description = StringColumn(length=-1)
    completedAt = DateTimeColumn()
    startDateTime = DateTimeColumn()
    comepletedDateTime = DateTimeColumn()
    caseID = IntegerColumn(foreignKey="DiagnosingCase.id",isIndex=True)
    priority = IntegerColumn(enum=TaskPriority,isNotNull=True,default=1)
    status = IntegerColumn(enum=TaskStatus,isNotNull=True,default=1)
    referenceTaskID = IntegerColumn(foreignKey="Task.id")

    referenceTask = Children(reference="Task.referenceTaskID")
    assignTo = Children(reference="TaskMember.userID")
