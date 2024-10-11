import {useState, useEffect} from "react";
import {POST} from "./util/RequestUtil";
import { BrookApplication } from "./core/BrookApplication";
import { Main3DRenderer } from "./core/Main3DRenderer";


let ROOT_URL = "http://localhost/";

function App() {
	let application = new BrookApplication(ROOT_URL);

	return (
		<>
			<Main3DRenderer application={application}/>
		</>
	);
}
export default App;
