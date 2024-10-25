from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children

@REGISTER
class Doctor (Record):
	userId = IntegerColumn(foreignKey='User.id', isIndex=True)
	medicalLicense = StringColumn(length=100,isNotNull=True)
	hospital = StringColumn(length=100)
	DiagnosingCase = Children(reference='DiagnosingCase.doctorId')