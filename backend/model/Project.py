from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children
from brook.model.Priority import ProjectPriority
from brook.model.Status import ProjectStatus
from xerial.DateTimeColumn import DateTimeColumn


@REGISTER
class Project (Record):
    projectName = StringColumn(length=128,isNotNull=True)
    description = StringColumn(length=-1)
    patientID = IntegerColumn(foreignKey="Patient.id",isIndex=True)
    priority = IntegerColumn(enum=ProjectPriority,isNotNull=True,default=1)
    status = IntegerColumn(enum=ProjectStatus,isNotNull=True,default=1)
    createdByUserID = IntegerColumn(foreignKey="User.id",isIndex=True)
    startDateTime = DateTimeColumn()
    completedDateTime = DateTimeColumn()
    
    ownedCase = Children(reference='DiagnosingCase.projectID')