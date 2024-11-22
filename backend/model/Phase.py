from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children
from brook.model.Priority import PhasePriority
from brook.model.Status import PhaseStatus
from xerial.DateTimeColumn import DateTimeColumn


@REGISTER
class Phase (Record):
    caseId = IntegerColumn(foreignKey="DiagnosingCase.id",isIndex=True)
    phaseName = StringColumn(length=128,isNotNull=True)
    description = StringColumn(length=-1)
    priority = IntegerColumn(enum=PhasePriority,isNotNull=True,default=1)
    status = IntegerColumn(enum=PhaseStatus,isNotNull=True,default=1)
    startDateTime = DateTimeColumn()
    completedDateTime = DateTimeColumn()
    
    task = Children(reference="Task.phaseID")
    model = Children(reference="PhaseModel.phaseId")