import {useState, useEffect} from "react";
import {POST} from "./util/RequestUtil";
import {Main3DRenderer} from "./component/renderer/Main3DRenderer";
import { BrookApplication } from "./core/BrookApplication";

let ROOT_URL = "http://localhost/";

function App() {
	let application = new BrookApplication(ROOT_URL); // creat (god)object of "BrookApplication" class

	return (
		<>
			<Main3DRenderer application={application}/>
		</>
	);
}

export default App;