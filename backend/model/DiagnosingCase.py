from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.DateColumn import DateColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children

from brook.model.Status import CaseStatus


@REGISTER
class DiagnosingCase (Record):
	__is_mapper__ = True

	doctor = IntegerColumn(foreignKey='Doctor.id', isIndex=True)
	patient = IntegerColumn(foreignKey='Patient.id', isIndex=True)
	description = StringColumn(length=-1)
	startDate = DateColumn()
	closeDate = DateColumn()
	status = IntegerColumn(enum=CaseStatus)
	ownedProject = Children(reference='Project.case')
	