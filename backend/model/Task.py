from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.Children import Children
from xerial.DateTimeColumn import DateTimeColumn
from xerial.IntegerColumn import IntegerColumn
from brook.util.InputValidation import validateInput
from brook.model.Priority import TaskPriority
from brook.model.Status import TaskStatus

@REGISTER
class Task (Record):
    taskName = StringColumn(length=128, isNotNull=True)
    description = StringColumn(length=-1)
    # phaseId = IntegerColumn(foreignKey="phase.id", isIndex=True, isNotNull=True)
    # assignTo = IntegerColumn(foreignKey="User.id", isIndex=True, isNotNull=True)
    # diagnosingCaseId = IntegerColumn(foreignKey="DiagnosingCase.id", isIndex=True, isNotNull=True)
    phaseId = IntegerColumn(foreignKey="phase.id", isIndex=True)
    assignTo = IntegerColumn(foreignKey="User.id", isIndex=True)
    diagnosingCaseId = IntegerColumn(foreignKey="DiagnosingCase.id", isIndex=True)
    isSubTask = IntegerColumn(isNotNull=True, default=0)
    parentTaskId= IntegerColumn(foreignKey="Task.id")
    priority = IntegerColumn(enum=TaskPriority, isNotNull=True, default=1) 
    status = IntegerColumn(enum=TaskStatus, isNotNull=True, default=1)

    subTasks = Children(reference="Task.parentTaskId")
    assignedUsers = Children(reference="User.id") 

    def validate(self):
            data = self.toDict()
            validated = {
                "taskName": validateInput(data, "taskName", str, minLength=3, maxLength=100),
                "description": validateInput(data, "description", str, maxLength=500),
                "priority": validateInput(data, "priority", int, valueRange=[1, 5]),  
                # "phaseId": validateInput(data, "phaseId", int),  
                "diagnosingCaseId": validateInput(data, "diagnosingCaseId", int), 
                "assignTo": validateInput(data, "assignTo", int), 
                "status": validateInput(data, "status", int),
                "isSubTask": validateInput(data, "isSubTask", int),
            }
            self.fromDict(validated)
            return validated
