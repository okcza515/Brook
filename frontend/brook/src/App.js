import { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { POST } from "./util/RequestUtil";
import { BrookApplication } from "./core/BrookApplication";
import { Main3DRenderer } from "./core/Main3DRenderer";
import { LoginPage } from "./page/LoginPage";
// import { RegisterPage } from "./page/RegisterPage";
import { UploadPage } from "./page/UploadPage";
// import Merge from "./component/from106/Merge";
//import Merge from "./component/from106/Merge";
//import { Taskmanager } from "./component/taskmanager/TaskTableManagement";
import PatientTable from "./component/Patient/Table";
import AddPatientsForm from "./component/Patient/AddForm";

let ROOT_URL = "http://localhost/";

function App() {
	let application = new BrookApplication(ROOT_URL);

	return (
    <Router>
      <div style={{ overflowX: "hidden" }}>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          {/* <Route path="/register" element={<RegisterPage />} /> */}
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/PatientForm" element ={<AddPatientsForm application={application} />}/>
          <Route path="/PatientTable" element ={<PatientTable application={application} />}/>
          {/* Add more routes as needed */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
