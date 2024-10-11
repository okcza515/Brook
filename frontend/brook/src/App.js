import {useState, useEffect} from "react";
import {POST} from "./util/RequestUtil";
import { BrookApplication } from "./core/BrookApplication";
<<<<<<< HEAD
import { Main3DRenderer } from "./core/Main3DRenderer";
=======
import { LoginPage } from "./page/LoginPage";
import { UploadPage } from "./page/UploadPage";
>>>>>>> 08f6c46d8143122e99d19c27ca2858772bc776fd


let ROOT_URL = "http://localhost/";

function App() {
	let application = new BrookApplication(ROOT_URL);

	return (
		<>
			{/* <Main3DRenderer application={application}/> */}
			<UploadPage />
		</>
	);
}
export default App;
