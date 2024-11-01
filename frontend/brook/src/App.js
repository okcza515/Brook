import { useState, useEffect } from "react";
import { POST } from "./util/RequestUtil";
import { Main3DRenderer } from "./component/renderer/Main3DRenderer";
import { BrookApplication } from "./core/BrookApplication";
import { Main3DRenderer } from "./core/Main3DRenderer";
import { LoginPage } from "./page/LoginPage";
import { UploadPage } from "./page/UploadPage";
import Merge from "./component/from106/Merge";
import { Taskmanager } from "./component/taskmanager/TaskTableManagement";
import AddPatientForm from "./component/Patient/AddForm";
import PatientTable from "./component/Patient/Table";

let ROOT_URL = "http://localhost/"

function App() {
  let application = new BrookApplication(ROOT_URL);

  return (
    <div style={{ overflowX: "hidden" }}>
      {/* <Main3DRenderer application={application}/> */}
      {/* <Merge /> */}
      {/* <Taskmanager /> */}
      <AddPatientsForm application={application}/>
    </div>
  );
}

export default App;
