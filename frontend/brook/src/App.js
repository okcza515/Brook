import {useState, useEffect} from "react";
import {POST} from "./util/RequestUtil";
import {Main3DRenderer} from "./component/renderer/Main3DRenderer";
import {BrookApplication} from "./core/Brook.Application"

let ROOT_URL = "http://localhost/";

function App() {
  let application = BrookApplication(ROOT_URL)

  return (
    <>
      <Main3DRenderer application={application} />
    </>
  );
}
export default App;
