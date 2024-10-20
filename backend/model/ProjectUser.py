from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.DateColumn import DateColumn
from xerial.IntegerColumn import IntegerColumn

from brook.model.CaseStatus import CaseStatus

@REGISTER
class DiagnosingCase (Record):
    __is_mapper__ = True
    projectId = IntegerColumn(foreignKey="Project.id",isIndex=True)
    userId = IntegerColumn(foreignKey="User.id",isIndex=True)