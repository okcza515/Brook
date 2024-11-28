from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.IntegerColumn import IntegerColumn
from brook.util.InputValidation import validateInput

@REGISTER
class PhaseModel (Record):
    phaseId = IntegerColumn(foreignKey="Phase.id", isIndex=True,)
    model = StringColumn(length=128, isNotNull=True,)

    def validate(self):
            data = self.toDict()
            validated = {
                "phaseId": validateInput(data, "phaseId", int),
                "model": validateInput(data, "description", str, maxLength=128),
            }
            self.fromDict(validated)
            return validated