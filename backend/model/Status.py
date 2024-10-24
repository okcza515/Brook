from enum import IntEnum

class CaseStatus (IntEnum):
    IN_PROGRESS = 1
    CLOSED = 2
    REJECTED  = 3

# according to clickup's project, there shouldn't be ProjectStatus

class TaskStatus (IntEnum):
    IN_PROGRESS = 1
    CLOSED = 2
    REJECTED  = 3
    
