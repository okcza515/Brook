from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.Children import Children
from xerial.DateTimeColumn import DateTimeColumn
from xerial.IntegerColumn import IntegerColumn

@REGISTER
class Task (Record):
    name = StringColumn(length=128,isNotNull=True)
    description = StringColumn(length=-1)
    completedAt = DateTimeColumn()
    createdAt = DateTimeColumn()
    updatedAt = DateTimeColumn()
    projectId = IntegerColumn(foreignKey="Project.id",isIndex=True)
    assignTo = IntegerColumn(foreignKey="User.id",isIndex=True)
    diagnosingCaseId = IntegerColumn(foreignKey="DiagnosingCase.id",isIndex=True)
    referanceTaskId = IntegerColumn(foreignKey="Task.id")
    referanceTask = Children(reference="Task.referanceTaskId")