import { Navigate } from "react-router-dom";
import { useApplication } from "../ApplicationContext";

const ProtectedRoute = ({ allowedRoles, element }) => {
	const { role } = useApplication();
	return allowedRoles.includes(role) ? (
		element
	) : (
		<Navigate to="/unauthorized" />
	);
};

export default ProtectedRoute;
