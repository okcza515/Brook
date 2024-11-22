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
const PatientCasesTable = lazy(() => import("../pages/case/CasesTable"));
const CaseDetails = lazy(() => import("../pages/case/CaseDetails"));
const CaseCreation = lazy(() => import("../pages/case/CaseCreation"));
const CaseEdition = lazy(() => import("../pages/case/CaseEdition"));
const ProjectDetails = lazy(() => import("../pages/project/ProjectDetails"));
const ProjectCreation = lazy(() => import("../pages/project/ProjectCreation"));
const ProjectEdition = lazy(() => import("../pages/project/ProjectEdition"));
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
const ReportSummary = lazy(() => import("../component/ReportSummaryComponents/ReportSummary"));

const routeConfig = [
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
		path: "/patients/:patientId/cases",
		isProtected: true,
		name: "PatientCasesTable",
		allowedRoles: ["admin", "doctor", "technician"],
		element: <PatientCasesTable />,
	},
	{
		path: "/patients/:patientId/cases/:caseId",
		isProtected: true,
		name: "CaseDetails",
		allowedRoles: ["admin", "doctor", "technician"],
		element: <CaseDetails />,
	},
	{
		path: "/patients/:patientId/cases/:caseId/project/:projectId",
		isProtected: true,
		name: "ProjectDetails",
		allowedRoles: ["admin", "doctor", "technician"],
		element: <ProjectDetails />,
	},
	{
		path: "/patients/:patientId/cases/:caseId/project/:projectId/task/:taskId",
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
		path: "/project/create",
		isProtected: true,
		name: "ProjectCreation",
		allowedRoles: ["admin", "technician"],
		element: <ProjectCreation />,
	},
	{
		path: "/patients/:patientId/cases/:caseId/project/:projectId/edit",
		isProtected: true,
		name: "ProjectEdition",
		allowedRoles: ["admin", "technician"],
		element: <ProjectEdition />,
	},
	{
		path: "/task/create",
		isProtected: true,
		name: "TaskCreation",
		allowedRoles: ["admin", "technician"],
		element: <TaskCreation />,
	},
	{
		path: "/patients/:patientId/cases/:caseId/project/:projectId/task/:taskId/edit",
		isProtected: true,
		name: "TaskEdition",
		allowedRoles: ["admin", "technician"],
		element: <TaskEdition />,
	},
	{
		path: "/report",
		isProtected: true,
		name: "ReportCase",
		allowedRoles: ["admin", "technician","doctor"],
		element: <ReportSummary />,
	},

	// Catch-all route
	// {
	//   path: "*"
	//   , element: <NotFound />,
	// }
];

export default routeConfig;
