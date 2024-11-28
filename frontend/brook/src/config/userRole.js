export const UserRole = {
  GUEST: 0,
  TECHNICIAN: 1,
  DOCTOR: 2,
  ADMIN: 3,
};

export const UserRoleName = Object.keys(UserRole).reduce((acc, key) => {
  acc[UserRole[key]] = key.toLowerCase(); // Convert to lowercase
  return acc;
}, {});