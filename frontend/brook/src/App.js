<<<<<<< HEAD
// import {useState, useEffect} from 'react'
// import {POST} from './util/RequestUtil'


// let ROOT_URL = 'http://localhost/'

// function App() {
// 	let [result, setResult] = useState(0);
// 	let [nameList, setNameList] = useState([{'name': 'Taweechai'}]);
	
// 	useEffect(() => {
// 		POST(`${ROOT_URL}api/getData`, "", (response) => {
// 			console.log(response);
// 			setNameList(response);
// 		});
// 	}, []);

// 	function handleResponse(response){
// 		console.log(response);
// 		setResult(`${response.isSuccess}`);
// 	}

// 	function handleSubmit(event){
// 		event.preventDefault();
// 		let name = event.target.name.value;
// 		let data = {name};
// 		console.log(data);
// 		POST(`${ROOT_URL}api/handleData`, data, handleResponse);
// 	}

// 	return (<>
// 		<form onSubmit={handleSubmit}>
// 			<input name="name"></input>
// 			<input type="submit"></input>
// 		</form>
// 		<ul>
// 		{
// 			nameList.map(
// 				(item) => {return (<li>{item.name}</li>)}
// 			)
// 		}
// 		</ul>
// 		<p>Result: {result}</p>
// 	</>);
// }
// export default App;

/////////////////////////////////////////////////////////////

// import {useState, useEffect} from 'react'
// import {POST} from './util/RequestUtil'
// import {Main3DRenderer} from './component/renderer/Main3DRenderer'
// import * as THREE from 'three';

// let ROOT_URL = 'http://localhost/'

// function App() {
// 	const scene = new THREE.Scene();
// 	const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
// 	const renderer = new THREE.WebGLRenderer();
// 	const geometry = new THREE.BoxGeometry( 1, 1, 1 );
// 	const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
// 	const cube = new THREE.Mesh( geometry, material );

// 	useEffect(() => {
// 		renderer.setSize( window.innerWidth, window.innerHeight );
// 		renderer.setAnimationLoop( animate );
// 		document.body.appendChild( renderer.domElement );
// 		scene.add( cube );
// 		camera.position.z = 5;
// 	}, []);

// 	function animate() {
// 		cube.rotation.x += 0.01;
// 		cube.rotation.y += 0.01;
// 		renderer.render( scene, camera );
// 	}
// }
// export default App;

// //////////////////////////////////////////////////////////

import { useState, useEffect } from 'react';
import { POST } from './util/RequestUtil';
import { Main3DRenderer } from './component/renderer/Main3DRenderer';
import * as THREE from 'three'; // Unused here, but you can remove or use it as needed

let ROOT_URL = 'http://localhost/';

function App() {
    // If you have state or other logic, handle it here
    const [data, setData] = useState(null);
    
    // Example of a POST request if you're using it elsewhere
    useEffect(() => {
        POST(`${ROOT_URL}/endpoint`, { key: 'value' })
            .then(response => setData(response))
            .catch(error => console.error(error));
    }, []);

    return (
        <div className="App">
            {/* You can render Main3DRenderer like this */}
            <Main3DRenderer />
        </div>
    );
=======
import {useState, useEffect} from "react";
import {POST} from "./util/RequestUtil";
import {Main3DRenderer} from "./component/renderer/Main3DRenderer";
import { BrookApplication } from "./core/BrookApplication";

let ROOT_URL = "http://localhost/";

function App() {
	let application = BrookApplication(ROOT_URL);

	return (
		<>
			<Main3DRenderer application={application}/>
		</>
	);
>>>>>>> 6896282df571e4ba9469b4dfb2c7a3d2dd17a25f
}

export default App;