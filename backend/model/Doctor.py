from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children

@REGISTER
class Doctor (Record):
	uid = IntegerColumn(foreignKey='User.id', isIndex=True)
	firstname = StringColumn(length=255)
	lastname = StringColumn(length=255)
	ownedCase = Children(reference='DiagnosingCase.doctor')
	assignedProject = Children(reference='ProjectMember.doctor')
	assignedTask = Children(reference='Task.assignedDoctor')