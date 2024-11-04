from xerial.DBSessionBase import REGISTER
from xerial.Record import Record
from xerial.StringColumn import StringColumn
from xerial.Children import Children
from xerial.DateTimeColumn import DateTimeColumn
from xerial.IntegerColumn import IntegerColumn
from brook.model.Priority import TaskPriority
from brook.model.Status import TaskStatus


@REGISTER
class Task (Record):
    name = StringColumn(length=128, isNotNull=True)
    description = StringColumn(length=-1)
    projectID = IntegerColumn(foreignKey="Project.id", isIndex=True, isNotNull=True)    # Foreign Key ไปยัง Project.id 
    assignTo = IntegerColumn(foreignKey="User.id", isIndex=True, isNotNull=True)    # เป็น Foreign Key ไปยัง User.id 
    diagnosingCaseID = IntegerColumn(foreignKey="DiagnosingCase.id", isIndex=True, isNotNull=True)    # เป็น Foreign Key ไปยัง DiagnosingCase.id 
    completedAt = DateTimeColumn() 
    createdAt = DateTimeColumn(isNotNull=True)
    updatedAt = DateTimeColumn()
    referenceTaskID = IntegerColumn(foreignKey="Task.id")   # เป็น Foreign Key ไปยัง Task.id
    priority = IntegerColumn(enum=TaskPriority, isNotNull=True, default=1) # ฟิลด์ที่ใช้เก็บลำดับความสำคัญของงาน โดยใช้ Enum TaskPriority และต้องไม่เป็น NULL โดยมีค่าเริ่มต้นเป็น 1
    status = IntegerColumn(enum=TaskStatus, isNotNull=True, default=1)# ฟิลด์ที่ใช้เก็บสถานะของงาน โดยใช้ Enum TaskStatus และต้องไม่เป็น NULL โดยมีค่าเริ่มต้นเป็น 1

    referenceTask = Children(reference="Task.referenceTaskID")  # กำหนดความสัมพันธ์แบบ self-referencing ให้สามารถอ้างอิงงานอื่นที่เกี่ยวข้องได้
    assignedUser = Children(reference="User.id") # กำหนดความสัมพันธ์ไปยังผู้ใช้งานที่ได้รับมอบหมาย โดยอ้างอิงจาก assignTo
    project = Children(reference="Project.id") # กำหนดความสัมพันธ์ไปยังโปรเจคที่งานนี้อยู่ใน โดยอ้างอิงจาก projectID
    diagnosingCase = Children(reference="DiagnosingCase.id")# กำหนดความสัมพันธ์ไปยัง DiagnosingCase ที่งานนี้เชื่อมโยง โดยอ้างอิงจาก diagnosingCaseID
