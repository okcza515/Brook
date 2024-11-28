import React, { Suspense, useState, useEffect } from "react";
import {
	BrowserRouter as Router,
	Routes,
	Route,
	useLocation,
} from "react-router-dom";
import { Layout } from "./component/Layout";
import { env } from "./config/env";
import routeConfig from "./routes/route.config";
import ProtectedRoute from "./routes/ProtectedRoute";
import { ApplicationProvider } from "./ApplicationContext";
import { BrookApplication } from "./core/BrookApplication";
import RoleBaseHomepage from "./pages/homepage/RoleBaseHomepage";
import { LoginPage } from "./page/LoginPage";
import { RegisterPage } from "./page/RegisterPage";
import PasswordResetPage from "./page/PasswordResetPage";

import AddPatientsForm from "./component/Patient/AddForm";
import TablePatient from "./component/Patient/Table";

import PhasePage from "./page/PhasePage"

const RoleUpdater = ({ role, setRole }) => {
	const location = useLocation();

	useEffect(() => {
		const newRole = localStorage.getItem("role");
		setRole(newRole);
	}, [location]);

	return <RoleBaseHomepage role={role} />;
};

const App = () => {
	const [role, setRole] = useState(localStorage.getItem("role"));
	let application = new BrookApplication(env.REACT_APP_API_PATH);

	return (
		<ApplicationProvider application={application}>
			<Router>
				<Suspense fallback={<div>Loading...</div>}>
					<Routes>
						<Route path="/phases" element={<PhasePage />} />
						<Route path="/login" element={<LoginPage />} />
						<Route path="/register" element={<RegisterPage />} />
						<Route
							path="/reset-password"
							element={<PasswordResetPage />}
						/>
						<Route
							path="/PatientForm"
							element={
								<AddPatientsForm application={application} />
							}
						/>
						<Route
							path="/PatientTable"
							element={<TablePatient application={application} />}
						/>
						<Route path="/" element={<Layout />}>
							<Route
								index
								element={
									<RoleUpdater
										role={role}
										setRole={setRole}
									/>
								}
							/>

							{routeConfig.map((route, index) => (
								<Route
									key={index}
									path={route.path}
									element={
										route.isProtected ? (
											<ProtectedRoute
												allowedRoles={
													route.allowedRoles
												}
												role={role}
												element={route.element}
											/>
										) : (
											route.element
										)
									}
								/>
							))}
						</Route>
					</Routes>
				</Suspense>
			</Router>
		</ApplicationProvider>
	);
};

export default App;
