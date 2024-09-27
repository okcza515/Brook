import {useState, useEffect} from "react";
import {POST} from "./util/RequestUtil";
import {Main3DRenderer} from "./component/renderer/Main3DRenderer";
import { BrookApplication } from "./core/BrookApplication";
import { LoginPage } from "./component/page/LoginPage";

let ROOT_URL = "http://localhost/";

function App() {
	let application = new BrookApplication(ROOT_URL);

	return (
		<>
			{/* <Main3DRenderer application={application}/> */}
			<LoginPage />
		</>
	);
}
export default App;
