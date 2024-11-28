from enum import IntEnum

class UserRole (IntEnum):
    GUEST = 0
    TECHNICIAN = 1
    DOCTOR = 2
    ADMIN = 3

GUEST = UserRole.GUEST.value
TECHNICIAN = UserRole.TECHNICIAN.value
DOCTOR = UserRole.DOCTOR.value
ADMIN = UserRole.ADMIN.value