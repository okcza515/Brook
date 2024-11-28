from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children
from brook.util.InputValidation import validateInput

@REGISTER
class Doctor (Record):
	userId = IntegerColumn(foreignKey='User.id',isIndex=True)
	medicalLicense = StringColumn(length=128,isNotNull=True)
	hospital = StringColumn(length=128)
	
	ownedCase = Children(reference='DiagnosingCase.doctorId')
	
	def validate(self):
		data = self.toDict()
		validated = {
			"userId": validateInput(data, "userId", int),
			"medicalLicense": validateInput(data, "medicalLicense", str,allowEmpty=False),
			"hospital":  validateInput(data, "hospital", str),
		}
		self.fromDict(validated)
		return validated
