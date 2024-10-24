<<<<<<< HEAD
import {useState, useEffect} from "react";
import {POST} from "./util/RequestUtil";
=======
import { useState, useEffect } from "react";
import { POST } from "./util/RequestUtil";
import { Main3DRenderer } from "./component/renderer/Main3DRenderer";
>>>>>>> ebb0e709eecbf0353f92ec1d31472000dc5615a3
import { BrookApplication } from "./core/BrookApplication";
import { Main3DRenderer } from "./core/Main3DRenderer";
import { LoginPage } from "./page/LoginPage";
import { UploadPage } from "./page/UploadPage";
import { Taskmanager } from "./component/taskmanager/taskmanagerapp";


let ROOT_URL = "http://localhost/";

function App() {
  let application = new BrookApplication(ROOT_URL);

  return (
    <>
      {/* <Main3DRenderer application={application} /> */}
      {/* <UploadPage /> */}
      {/* <Taskmanager /> */}
    </>
  );
}

export default App;
