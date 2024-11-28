import { Navigate, useNavigate } from "react-router-dom";
import { useApplication } from "../ApplicationContext";
import { useEffect } from "react";

const ProtectedRoute = ({ allowedRoles, element }) => {
	const { role, userId } = useApplication();
	const navigate = useNavigate();
	useEffect(() => {
		if (!role && !userId) {
			navigate("/login");
		}
	}, []);
	
	return allowedRoles.includes(role) ? (
		element
	) : (
		<Navigate to="/unauthorized" />
	);
};

export default ProtectedRoute;
