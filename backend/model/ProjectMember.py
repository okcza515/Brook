from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.DateColumn import DateColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children
from enum import IntEnum

class ProjectMemberStatus(IntEnum):
    IS_MEMBER = 1
    WAS_MEMBER = 0 
    # when kicked the member that was doing some tasks, they will actually not be removed from the project 
    # but kept as history instead.
    # the person who WAS_MEMBER cannot be interacted or assigned to the project anymore
    # (however, if kicked user that is doing nothing, he will be removed from the project right away)
@REGISTER
class ProjectMember (Record):
    __is_mapper__ = True
 
    userID = IntegerColumn(foreignKey='User.id', isIndex=True)
    projectID = IntegerColumn(foreignKey='Project.id', isIndex=True)
    isMember = IntegerColumn(enum=ProjectMemberStatus, isNotNull=True, default=1)