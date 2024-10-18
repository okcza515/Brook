from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn

@REGISTER
class User (Record):
	__table_name__ = "BrookUser" 
	loginName = StringColumn(length=64)
	hashedPassword = StringColumn(length=128)
	email = StringColumn(length=128)