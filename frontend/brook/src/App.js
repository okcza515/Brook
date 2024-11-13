import { useState, useEffect } from "react";
import { POST } from "./util/RequestUtil";
import { BrookApplication } from "./core/BrookApplication";
import { Main3DRenderer } from "./core/Main3DRenderer";
import { LoginPage } from "./page/LoginPage";
import { UploadPage } from "./page/UploadPage";
<<<<<<< HEAD
import Merge from "./component/from106/Merge";
import { Taskmanager } from "./component/taskmanager/taskmanagerapp";
// import AddPatientsForm from "./component/Form/AddPatientsForm";
=======
// import Merge from "./component/from106/Merge";
//import Merge from "./component/from106/Merge";
import { Taskmanager } from "./component/taskmanager/TaskTableManagement";
import PatientTable from "./component/Patient/Table";
import AddPatientsForm from "./component/Patient/AddForm";
>>>>>>> 7e0f2dfe093cc2cbf478701b32524ecbc97e13fa

let ROOT_URL = "http://localhost/";

function App() {
	let application = new BrookApplication(ROOT_URL);

<<<<<<< HEAD
  return (
    <div style={{ overflowX: "hidden" }}>
      {/* <Main3DRenderer application={application}/> */}
      <Merge />
      {/* <Taskmanager /> */}
    </div>
  );
=======
	return (
		<div style={{ overflowX: "hidden" }}>
			{/* <Main3DRenderer application={application}/> */}
			{/* <Merge /> */}
			<Taskmanager />
		</div>
	);
>>>>>>> 7e0f2dfe093cc2cbf478701b32524ecbc97e13fa
}

export default App;
