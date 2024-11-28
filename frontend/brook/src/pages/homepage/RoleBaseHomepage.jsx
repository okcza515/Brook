import { lazy, useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useApplication } from "../../ApplicationContext";

const AdminHomepage = lazy(() => import("./AdminHomepage"));
const DoctorHomepage = lazy(() => import("./DoctorHomepage"));
const TechnicianHomepage = lazy(() => import("./TechnicianHomepage"));

const RoleBaseHomepage = () => {
	const location = useLocation();
	const { role, setRole } = useApplication();

	useEffect(() => {
		const newRole = localStorage.getItem("role");
		setRole(newRole);
	}, [location]);

	if (role === "admin") return <AdminHomepage />;
	if (role === "doctor") return <DoctorHomepage />;
	if (role === "technician") return <TechnicianHomepage />;

	return <Navigate to="/login" />;
};

export default RoleBaseHomepage;
