import { useState, useEffect } from "react";
import { POST } from "./util/RequestUtil";
import { Main3DRenderer } from "./component/renderer/Main3DRenderer";
import { BrookApplication } from "./core/BrookApplication";
import { LoginPage } from "./page/LoginPage";
import { UploadPage } from "./page/UploadPage";
// import TestApp from "./component/Test";
// import Merge from "./component/from106/Merge";
import { Taskmanager } from "./component/taskmanager/taskmanagerapp";
import AddPatientsForm from "./component/FormPatient/AddPatientsForm";

let ROOT_URL = "http://localhost/"

function App() {
  let application = new BrookApplication(ROOT_URL);


	return (
		<div style={{ overflowX: "hidden" }}>
			{/* <Main3DRenderer application={application}/> */}
			{/* <Merge /> */}
			<AddPatientsForm/>
		</div>
	);
}

export default App;
