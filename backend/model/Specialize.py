from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.IntegerColumn import IntegerColumn
from xerial.Children import Children

@REGISTER
class Specialize (Record):
    name = StringColumn()
    user = Children(reference="User.specialize")