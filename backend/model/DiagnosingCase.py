from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.DateColumn import DateColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children
from brook.model.Priority import CasePriority
from brook.model.Status import CaseStatus

from brook.model.Status import CaseStatus


@REGISTER
class DiagnosingCase (Record):
	diagnosisDescription= StringColumn(length=-1,isNotNull=True)
	priority = IntegerColumn(enum=CasePriority,isNotNull=True,default=1)
	status = IntegerColumn(enum=CaseStatus,isNotNull=True,default=1)
	doctorId = IntegerColumn(foreignKey='User.id', isIndex=True)
	patientId = IntegerColumn(foreignKey="Patient.id",isIndex=True)
	isDeleted = IntegerColumn(isNotNull=True, default=0)
 
	projects = Children(reference='Project.caseID')
