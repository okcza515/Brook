from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children

@REGISTER
class Doctor (Record):
    userId = IntegerColumn(foreignKey='User.id',isIndex=True)
    #firstName = StringColumn(length=128,isNotNull=True)
    #lastName = StringColumn(length=128,isNotNull=True)
    #email = StringColumn(length=128,isNotNull=True)
    #isDeleted = IntegerColumn(isNotNull=True,default=1)
    medicalLicense = StringColumn(length=128,isNotNull=True)
    hospital = StringColumn(length=128)
    
    ownedCase = Children(reference='DiagnosingCase.doctorId')
