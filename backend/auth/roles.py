from enum import Enum

class UserRole(str, Enum):
    ADMIN = "Admin"
    PLANT_MANAGER = "Plant Manager"
    MAINTENANCE_ENGINEER = "Maintenance Engineer"
    TECHNICIAN = "Technician"
    COMPLIANCE_OFFICER = "Compliance Officer"