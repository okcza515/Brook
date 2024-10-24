from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.DateColumn import DateColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children

from brook.model.Priority import ProjectPriority

@REGISTER
class Project (Record):

    case = IntegerColumn(foreignKey='DiagnosingCase.id', isIndex=True)
    description = StringColumn(length=-1)
    priority = IntegerColumn(enum=ProjectPriority)
    startDate = DateColumn()
    closeDate = DateColumn()
    ownedTask = Children(reference='Task.project')
    member = Children(reference='ProjectMember.project')
