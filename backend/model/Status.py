from enum import IntEnum

class PhaseStatus (IntEnum):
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

class CaseMemberStatus:
    IS_MEMBER = 1
    WAS_MEMBER = 0