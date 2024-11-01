import { useState, useEffect } from "react";
import { POST } from "./util/RequestUtil";
import { Main3DRenderer } from "./component/renderer/Main3DRenderer";
import { BrookApplication } from "./core/BrookApplication";
// import { Main3DRenderer } from "./core/Main3DRenderer";
<<<<<<< HEAD
//import { LoginPage } from "./page/LoginPage";
//import { UploadPage } from "./page/UploadPage";
//import Merge from "./component/from106/Merge";
import { Taskmanager } from "./component/taskmanager/TaskTableManager";
//import AddPatientsForm from "./component/FormPatient/AddPatientsForm";
=======
import { LoginPage } from "./page/LoginPage";
import { UploadPage } from "./page/UploadPage";
import Merge from "./component/from106/Merge";
import { Taskmanager } from "./component/taskmanager/TaskTableManagement";
import AddPatientsForm from './component/FormPatient/AddPatientsForm';

>>>>>>> 7722646afd31c4126cb60f3ddda4bef760211808

let ROOT_URL = "http://localhost/"

function App() {
  let application = new BrookApplication(ROOT_URL);

  return (
    <div style={{ overflowX: "hidden" }}>
      {/* <Main3DRenderer application={application}/> */}
      {/* <Merge /> */}
      <Taskmanager />
    </div>
  );
}

export default App;
