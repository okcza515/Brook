from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.DateColumn import DateColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children


@REGISTER
class ProjectMember (Record):
    __is_mapper__ = True
 
    doctor = IntegerColumn(foreignKey='Doctor.id', isIndex=True)
    project = IntegerColumn(foreignKey='Project.id', isIndex=True)