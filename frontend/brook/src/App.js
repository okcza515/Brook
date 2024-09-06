<<<<<<< HEAD
import {useState, useEffect} from 'react'
import {POST} from './util/RequestUtil'
import './component/renderer/Main3DRenderer'
=======
import {useState, useEffect} from "react";
import {POST} from "./util/RequestUtil";
import {Main3DRenderer} from "./component/renderer/Main3DRenderer";
import { BrookApplication } from "./core/BrookApplication";
>>>>>>> 6896282df571e4ba9469b4dfb2c7a3d2dd17a25f

let ROOT_URL = "http://localhost/";

function App() {
	let application = BrookApplication(ROOT_URL);

<<<<<<< HEAD
	function handleResponse(response){
		console.log(response);
		setResult(`${response.isSuccess}`);
	}

	function handleSubmit(event){
		event.preventDefault();
		let name = event.target.name.value;
		let data = {name};
		console.log(data);
		POST(`${ROOT_URL}api/handleData`, data, handleResponse);
	}

	function App() {
		<>
			<Main3DRenderer/>
		</>
	}

camera.position.z = 5;

	return (<>
		<form onSubmit={handleSubmit}>
			<input name="name"></input>
			<input type="submit"></input>
		</form>
		<ul>
		{
			nameList.map(
				(item) => {return (<li>{item.name}</li>)}
			)
		}
		</ul>
		<p>Result: {result}</p>
	</>);
=======
	return (
		<>
			<Main3DRenderer application={application}/>
		</>
	);
>>>>>>> 6896282df571e4ba9469b4dfb2c7a3d2dd17a25f
}
export default App;
