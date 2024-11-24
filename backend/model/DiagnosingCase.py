from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.DateTimeColumn import DateTimeColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children
from brook.model.Priority import CasePriority
from brook.model.Status import CaseStatus

from brook.model.Status import CaseStatus


@REGISTER
class DiagnosingCase (Record):
    title = StringColumn(length=128,isNotNull=True)
    diagnosingDescription= StringColumn(length=-1,isNotNull=True, default='')
    priority = IntegerColumn(enum=CasePriority,isNotNull=True,default=1)
    status = IntegerColumn(enum=CaseStatus,isNotNull=True,default=1)
    doctorId = IntegerColumn(foreignKey='Doctor.id', isIndex=True)
    patientId = IntegerColumn(foreignKey="Patient.id",isIndex=True)
    isDeleted = IntegerColumn(isNotNull=True, default=0)
    createdAt = DateTimeColumn(isNotNull=True)
    
    phases = Children(reference='Phase.caseId')
    members = Children(reference='DiagnosingCaseMember.caseId')
