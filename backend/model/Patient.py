from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.Children import Children

@REGISTER
class Patient (Record):
	hn = IntegerColumn(unique=True)
	firstname = StringColumn(length=255)
	lastname = StringColumn(length=255)
	age = IntegerColumn()  
    gender = StringColumn(length=255)  
    email = StringColumn(length=255) 
    telephone = StringColumn(length=20) 
	uploadpicture = StringColumn(length=255)
	registeredCase = Children(reference='DiagnosingCase.patient')

	def sayHi(self):
		print(f'Hi from {self.firstname} {self.lastname}')