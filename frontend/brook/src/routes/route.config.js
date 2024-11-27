import { lazy } from "react";

// Lazy-loaded components
const LoginPage = lazy(() => import("../page/LoginPage"));

const PasswordResetPage = lazy(() => import("../page/PasswordResetPage"));
// const AdminHomepage = lazy(() => import("../pages/homepage/AdminHomepage"));
// const DoctorHomepage = lazy(() => import("../pages/homepage/DoctorHomepage"));
// const TechnicianHomepage = lazy(() => import("../pages/homepage/TechnicianHomepage"));
const DoctorsTable = lazy(() => import("../pages/doctor/DoctorsTable"));
const DoctorDetails = lazy(() => import("../pages/doctor/DoctorDetails"));
const TechniciansTable = lazy(() =>
	import("../pages/technician/TechniciansTable")
);
const TechnicianDetails = lazy(() =>
	import("../pages/technician/TechnicianDetails")
);
const PatientsTable = lazy(() => import("../pages/patient/PatientsTable"));
const PatientDetails = lazy(() => import("../pages/patient/PatientDetails"));
const PatientCreation = lazy(() => import("../pages/patient/PatientCreation"));
const PatientEdition = lazy(() => import("../pages/patient/PatientEdition"));
const CaseDetails = lazy(() => import("../pages/case/CaseDetails"));
const CaseCreation = lazy(() => import("../pages/case/CaseCreation"));
const CaseEdition = lazy(() => import("../pages/case/CaseEdition"));
const PhasesTable = lazy(() => import("../pages/phase/PhasesTable"));
const PhaseDetails = lazy(() => import("../pages/phase/PhaseDetails"));
const PhaseCreation = lazy(() => import("../pages/phase/PhaseCreation"));
const PhaseEdition = lazy(() => import("../pages/phase/PhaseEdition"));
const TaskDetails = lazy(() => import("../pages/task/TaskDetails"));
const TaskCreation = lazy(() => import("../pages/task/TaskCreation"));
const TaskEdition = lazy(() => import("../pages/task/TaskEdition"));
const TechnicianDashboard = lazy(() =>
	import("../pages/technician/TechnicianDashboard")
);
const UsersTable = lazy(() => import("../pages/user/UsersTable"));
const UserCreation = lazy(() => import("../pages/user/UserCreation"));
const UserEdition = lazy(() => import("../pages/user/UserEdition"));
const DoctorEdition = lazy(() => import("../pages/doctor/DoctorEdition"));
const DoctorCreation = lazy(() => import("../pages/doctor/DoctorCreation"));
const NotFound = lazy(() => import("../pages/NotFound"));
const Unauthorized = lazy(() => import("../pages/Unauthorized"));

let routeConfig = [
	{
		path: "*",
		isProtected: false,
		name: "Not Found",
		element: <NotFound />,
	},
	{
		path: "/unauthorized",
		isProtected: false,
		name: "Unauthorized",
		element: <Unauthorized />,
	},
	{
		path: "/login",
		isProtected: false,
		name: "LoginPage",
		element: <LoginPage />,
	},
	{
		path: "/reset-password",
		isProtected: false,
		name: "PasswordResetPage",
		element: <PasswordResetPage />,
	},
	// Admin-only routes
	{
		path: "/users", // see list of admins or technicians
		isProtected: true,
		name: "UsersTable",
		allowedRoles: ["admin"],
		element: <UsersTable />,
	},
	{
		path: "/users/create", // create admin or technician
		isProtected: true,
		name: "UserCreation",
		allowedRoles: ["admin"],
		element: <UserCreation />,
	},
	{
		path: "/users/:userId/edit", // edit admin or technician
		isProtected: true,
		name: "UserEdition",
		allowedRoles: ["admin"],
		element: <UserEdition />,
	},
	{
		path: "/patients/create", // create patients
		isProtected: true,
		name: "PatientCreation",
		allowedRoles: ["admin"],
		element: <PatientCreation />,
	},
	{
		path: "/patients/:patientId/edit", // edit patient
		isProtected: true,
		name: "PatientEdition",
		allowedRoles: ["admin"],
		element: <PatientEdition />,
	},
	{
		path: "/doctors", // list of doctors
		isProtected: true,
		name: "DoctorsTable",
		allowedRoles: ["admin"],
		element: <DoctorsTable />,
	},
	{
		path: "/doctors/create", // create doctors
		isProtected: true,
		name: "DoctorCreation",
		allowedRoles: ["admin"],
		element: <DoctorCreation />,
	},
	{
		path: "/doctors/:doctorId",
		isProtected: true,
		name: "DoctorDetails",
		allowedRoles: ["admin"],
		element: <DoctorDetails />,
	},
	{
		path: "/doctors/:doctorId/edit", // edit doctors
		isProtected: true,
		name: "DoctorEdition",
		allowedRoles: ["admin"],
		element: <DoctorEdition />,
	},
	{
		path: "/technicians", // list of technicians
		isProtected: true,
		name: "TechniciansTable",
		allowedRoles: ["admin"],
		element: <TechniciansTable />,
	},
	{
		path: "/technicians/:technicianId",
		isProtected: true,
		name: "TechnicianDetails",
		allowedRoles: ["admin"],
		element: <TechnicianDetails />,
	},

	// Admin & Doctor shared routes
	{
		path: "/patients",
		isProtected: true,
		name: "PatientsTable",
		allowedRoles: ["admin", "doctor", "technician"],
		element: <PatientsTable />,
	},
	{
		path: "/patients/:patientId",
		isProtected: true,
		name: "PatientDetails",
		allowedRoles: ["admin", "doctor", "technician"],
		element: <PatientDetails />,
	},
	{
		path: "/patients/:patientId/cases/:caseId",
		isProtected: true,
		name: "CaseDetails",
		allowedRoles: ["admin", "doctor", "technician"],
		element: <CaseDetails />,
	},
	{
		path: "/patients/:patientId/cases/:caseId/phases/:phaseId",
		isProtected: true,
		name: "PhaseDetails",
		allowedRoles: ["admin", "doctor", "technician"],
		element: <PhaseDetails />,
	},
	{
		path: "/patients/:patientId/cases/:caseId/phases/:phaseId/tasks/:taskId",
		isProtected: true,
		name: "TaskDetails",
		allowedRoles: ["admin", "doctor", "technician"],
		element: <TaskDetails />,
	},

	// Technician-specific routes
	{
		path: "/technician/dashboard",
		isProtected: true,
		name: "TechnicianDashboard",
		allowedRoles: ["technician"],
		element: <TechnicianDashboard />,
	},

	{
		path: "/case/create",
		isProtected: true,
		name: "CaseCreation",
		allowedRoles: ["admin", "technician"],
		element: <CaseCreation />,
	},
	{
		path: "/patients/:patientId/cases/:caseId/edit",
		isProtected: true,
		name: "CaseEdition",
		allowedRoles: ["admin", "technician"],
		element: <CaseEdition />,
	},
	{
		path: "/phase/create",
		isProtected: true,
		name: "PhaseCreation",
		allowedRoles: ["admin", "technician"],
		element: <PhaseCreation />,
	},
	{
		path: "/patients/:patientId/cases/:caseId/phases",
		isProtected: true,
		name: "PhasesTable",
		allowedRoles: ["admin", "technician"],
		element: <PhasesTable />,
	},
	{
		path: "/patients/:patientId/cases/:caseId/phases/:phaseId/edit",
		isProtected: true,
		name: "PhaseEdition",
		allowedRoles: ["admin", "technician"],
		element: <PhaseEdition />,
	},
	{
		path: "/task/create",
		isProtected: true,
		name: "TaskCreation",
		allowedRoles: ["admin", "technician"],
		element: <TaskCreation />,
	},
	{
		path: "/patients/:patientId/cases/:caseId/phases/:phaseId/tasks/:taskId/edit",
		isProtected: true,
		name: "TaskEdition",
		allowedRoles: ["admin", "technician"],
		element: <TaskEdition />,
	},

	// Catch-all route
	// {
	//   path: "*"
	//   , element: <NotFound />,
	// }
];
routeConfig = routeConfig.sort((a, b) => {
	if (!a.isProtected && b.isProtected) {
		return -1;
	}
	if (a.isProtected && !b.isProtected) {
		return 1;
	}

	return a.name.localeCompare(b.name);
});

export default routeConfig;
