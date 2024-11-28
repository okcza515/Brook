from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.DateColumn import DateColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children
from brook.model.Priority import CasePriority
from brook.model.Status import CaseStatus

from brook.model.Status import CaseStatus, CaseMemberStatus
from brook.util.InputValidation import validateInput


@REGISTER
class DiagnosingCaseMember (Record):
    __is_mapper__ = True
    caseId = IntegerColumn(foreignKey="DiagnosingCase.id",isIndex=True)
    userId = IntegerColumn(foreignKey="User.id",isIndex=True)
    isMember = IntegerColumn(enum=CaseMemberStatus, isNotNull=True, default=1)
    
    tasks = Children(reference="TaskMember.caseId")
    
    def validate(self):
        data = self.toDict()
        validated = {
            "caseId": validateInput(data, "caseId", int),
            "userId": validateInput(data, "userId", int),
            "isMember": validateInput(data, "isMember", int, valueRange=[0, 1]),
        }
        self.fromDict(validated)
        return validated