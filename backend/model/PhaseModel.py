from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.IntegerColumn import IntegerColumn

@REGISTER
class PhaseModel (Record):
    phaseId = IntegerColumn(foreignKey="Phase.id", isIndex=True,)
    model = StringColumn(length=128, isNotNull=True,)