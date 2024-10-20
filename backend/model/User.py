from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.IntegerColumn import IntegerColumn
from backend.model import UserRole
from xerial.Children import Children

@REGISTER
class User (Record):
	__table_name__ = "BrookUser" 
	firstName = StringColumn(length=64,isNotNull=True)
	lastName = StringColumn(length=64,isNotNull=True)
	username = StringColumn(length=64,isNotNull=True)
	password = StringColumn(length=128,isNotNull=True)
	email = StringColumn(length=128,isNotNull=True)
	role = IntegerColumn(enum=UserRole,isNotNull=True,default=3)
	specialize = IntegerColumn(foreignKey='Specialize.id', isIndex=True)
	Doctor = Children(reference="Doctor.userId")
	Task = Children(reference="Task.assignTo")
	Project = Children(reference="Project.createdBy")
	ProjectUser = Children(reference="ProjectUser.userId")