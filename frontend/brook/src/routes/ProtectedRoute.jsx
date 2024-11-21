import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles, role, element }) => {
  return allowedRoles.includes(role) ? element : <Navigate to="/unauthorized" />;
};

export default ProtectedRoute;
