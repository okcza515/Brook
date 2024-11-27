from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.DateTimeColumn import DateTimeColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children
from model.Priority import CasePriority
from model.Status import CaseStatus
from brook.util.InputValidation import validateInput
from datetime import datetime

from model.Status import CaseStatus


@REGISTER
class DiagnosingCase (Record):
    title = StringColumn(length=128,isNotNull=True)
    description= StringColumn(length=-1,isNotNull=True, default='')
    priority = IntegerColumn(enum=CasePriority,isNotNull=True,default=1)
    status = IntegerColumn(enum=CaseStatus,isNotNull=True,default=1)
    doctorId = IntegerColumn(foreignKey='Doctor.id', isIndex=True)
    patientId = IntegerColumn(foreignKey="Patient.id",isIndex=True)
    isDeleted = IntegerColumn(isNotNull=True, default=0)
    createdAt = DateTimeColumn(isNotNull=True,default=datetime.now().strftime('%Y-%m-%d %H:%M:%S'))

    phases = Children(reference='Phase.caseId')
    members = Children(reference='DiagnosingCaseMember.caseId')

    def validate(self):
        data = self.toDict()
        validated = {
            "title": validateInput(data, "title", str, minLength=3, maxLength=100),
            "description": validateInput(data, "description", str, maxLength=500),
            "priority": validateInput(data, "priority", int, valueRange=[1, 5]),  
            "doctorId": validateInput(data, "doctorId", int),  
            "patientId": validateInput(data, "patientId", int), 
            "status": validateInput(data, "status", int),
        }
        self.fromDict(validated)
        return validated
