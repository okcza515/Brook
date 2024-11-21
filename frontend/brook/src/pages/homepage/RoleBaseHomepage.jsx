import { lazy } from 'react'
import { Navigate } from "react-router-dom";

const AdminHomepage = lazy(() => import("./AdminHomepage"));
const DoctorHomepage = lazy(() => import("./DoctorHomepage"));
const TechnicianHomepage = lazy(() => import("./TechnicianHomepage"));

const RoleBaseHomepage = ({ role }) => {
  if (role === "admin") return <AdminHomepage />;
  if (role === "doctor") return <DoctorHomepage />;
  if (role === "technician") return <TechnicianHomepage />;
  return <Navigate to="/login" />;
};

export default RoleBaseHomepage;
