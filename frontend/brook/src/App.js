import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { BrookApplication } from "./core/BrookApplication";
import { Main3DRenderer } from "./core/Main3DRenderer";
import { LoginPage } from "./page/LoginPage";
import { RegisterPage } from "./page/RegisterPage";
import { ResetPasswordPage } from "./page/ResetPasswordPage";
import { HomePage } from "./page/HomePage";
import { PatientsPage } from "./page/PatientsPage";
import { PatientOverviwPage } from "./page/PatientOverviewPage";
import { UploadPage } from "./page/UploadPage";
import TaskPage from "./component/taskmanager/TaskPage";
import PhasePage from "./component/phasemanager/PhasePage";
import AddPatientsForm from "./component/Patient/AddForm";
import PatientTablePage from "./component/Patient/Table";
import ReportSummary from './component/ReportSummaryComponents/ReportSummary';  
import ReportTable from './component/ReportSummaryComponents/ReportTable';
import DoctorPage from "./page/DoctorPage";
import { env } from "./config/env";

function App() {
	let application = new BrookApplication(env.REACT_APP_API_PATH);

	return (
		<Router>
			<div style={{ overflowX: "hidden" }}>
				<Routes>
					<Route
						path="/login"
						element={<LoginPage application={application} />}
					/>
					<Route path="/register" element={<RegisterPage />} />
					<Route
						path="/reset-password"
						element={<ResetPasswordPage />}
					/>
					<Route path="/" element={<HomePage />} />
					<Route path="/patients" element={<PatientsPage />} />
					<Route
						path="/patients/patient/:id"
						element={<PatientOverviwPage />}
					/>
					<Route path="/upload" element={<UploadPage />} />
					<Route path="/tasks" element={<TaskPage />} />
					<Route path="/PatientForm" element={<AddPatientsForm application={application}/>}/>
					<Route path="/PatientTable" element={<PatientTablePage />} />
					<Route path="/phases" element={<PhasePage />} />
					<Route
						path="/doctor"
						element={<DoctorPage application={application} />}
					/>
					<Route path="/table-report" element={<><ReportTable /></>} /> {/* Home route with Background and LinkButton */}
					<Route path="/report-summary" element={<ReportSummary />} /> {/* Report page route */}
				</Routes>
			</div>
		</Router>
	);
}

export default App;
