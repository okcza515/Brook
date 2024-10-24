from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.DateColumn import DateColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children

from brook.model.Priority import TaskPriority

@REGISTER
class Task (Record):

    project = IntegerColumn(foreignKey='Project.id', isIndex=True)
    description = StringColumn(length=-1)
    priority = IntegerColumn(enum=TaskPriority)
    startDate = DateColumn()
    closeDate = DateColumn()