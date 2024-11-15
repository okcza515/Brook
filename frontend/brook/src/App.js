import { useState, useEffect } from "react";
import { POST } from "./util/RequestUtil";
import { BrookApplication } from "./core/BrookApplication";
import { Main3DRenderer } from "./core/Main3DRenderer";
import { LoginPage } from "./page/LoginPage";
import { UploadPage } from "./page/UploadPage";
// import Merge from "./component/from106/Merge";
//import Merge from "./component/from106/Merge";
//import { Taskmanager } from "./component/taskmanager/TaskTableManagement";
import PatientTable from "./component/Patient/Table";
import AddPatientsForm from "./component/Patient/TryAddForm";

let ROOT_URL = "http://localhost/";

function App() {
	let application = new BrookApplication(ROOT_URL);

	return (
		<div style={{ overflowX: "hidden" }}>
			{/* <Main3DRenderer application={application}/> */}
			{/* <Merge /> */}
			<AddPatientsForm application={application}/>
			{/* <Taskmanager /> */}
		</div>
	);
}

export default App;
