from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children
from brook.model import UserRole
from brook.util.InputValidation import validateInput
from argon2 import PasswordHasher

@REGISTER
class User (Record):
	__table_name__ = "BrookUser" 
	firstName = StringColumn(length=64,isNotNull=True)
	lastName = StringColumn(length=64,isNotNull=True)
	password = StringColumn(length=128,isNotNull=True)
	email = StringColumn(length=128,isNotNull=True)
	role = IntegerColumn(enum=UserRole,isNotNull=True,default=UserRole.GUEST)
	isDeleted = IntegerColumn(isNotNull=True,default=0)
	#specialize = IntegerColumn(foreignKey='Specialize.id', isIndex=True)
 
	isMemberOfCase = Children(reference="DiagnosingCaseMember.userId")
	assignedTask = Children(reference="Task.assignTo")
	def validate(self):
		data = self.toDict()
		validated = {
    		"email": validateInput(data, "email", str),
    		"firstName": validateInput(data, "firstName", str, onlyAlphabet=True),
    		"lastName":  validateInput(data, "lastName", str, onlyAlphabet=True),
    		"password":  validateInput(data, "password", str),
			"email": validateInput(data, "email", str),
			"role": validateInput(data, "role", int, valueRange=[0, 3]),
			"isDeleted": validateInput(data, "isDeleted", int, valueRange=[0, 1])
		}
		self.fromDict(validated)
		return validated
	def hashPassword(self):
		ph = PasswordHasher()
		self.password = ph.hash(self.password)