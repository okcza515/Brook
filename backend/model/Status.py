from enum import IntEnum

class ProjectStatus (IntEnum):
    IN_PROGRESS = 1
    CLOSED = 2
    CANCLED = 3

class CaseStatus (IntEnum):
    IN_PROGRESS = 1
    CLOSED = 2
    REJECTED  = 3

class TaskStatus (IntEnum):
    PENDING = 1
    IN_PROGRESS = 2
    FINISHED = 3    
