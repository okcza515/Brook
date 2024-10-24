from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children

@REGISTER
class Project (Record):
    name = StringColumn(length=128,isNotNull=True)
    description = StringColumn(length=-1)
    lastname = StringColumn(length=255)
    patientId = IntegerColumn(foreignKey="Patient.id",isIndex=True)
    createdBy = IntegerColumn(foreignKey="User.id",isIndex=True)
    Task = Children(reference='Task.projectId')
    ProjectUser = Children(reference='ProjectUser.projectId')
