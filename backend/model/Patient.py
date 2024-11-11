from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.Children import Children
from xerial.DateTimeColumn import DateTimeColumn
from xerial.IntegerColumn import IntegerColumn
from model import Gender

@REGISTER
class Patient (Record):
	hn = IntegerColumn()
	firstname = StringColumn(length=255)
	lastname = StringColumn(length=255)
	dateOfBirth = DateTimeColumn()
	telephone = StringColumn(length=255)
	project = Children(reference="Project.patientId")
	gender = IntegerColumn(enum=Gender)
	email = StringColumn(length=255)
	image = StringColumn(length=64)
 
	medicalHistory = Children(reference="Project.patientID")
