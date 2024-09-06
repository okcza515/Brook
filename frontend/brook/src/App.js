import {useState, useEffect} from 'react'
import {POST} from './util/RequestUtil'
import { Main3DRenderer } from './component/renderer/Main3DRenderer';
import { brookApplication } from './core/brookApplication';
let ROOT_URL = 'http://localhost/'

function App() {
<<<<<<< HEAD
	let application = new BrookApplication(ROOT_URL);
	console.log(application);
=======
	let application = brookApplication(ROOT_URL);
>>>>>>> 93c6fe7f1f49c4785e1efab556fbefdd8325bda1

	return (
		<>
			<Main3DRenderer />
		</>
	)

}
export default App;

	// let [result, setResult] = useState(0);
	// let [nameList, setNameList] = useState([{'name': 'Taweechai'}]);
	
	// useEffect(() => {
	// 	POST(`${ROOT_URL}api/getData`, "", (response) => {
	// 		console.log(response);
	// 		setNameList(response);
	// 	});
	// }, []);

	// function handleResponse(response){
	// 	console.log(response);
	// 	setResult(`${response.isSuccess}`);
	// }

	// function handleSubmit(event){
	// 	event.preventDefault();
	// 	let name = event.target.name.value;
	// 	let data = {name};
	// 	console.log(data);
	// 	POST(`${ROOT_URL}api/handleData`, data, handleResponse);
	// }

	// return (<>
	// 	<form onSubmit={handleSubmit}>
	// 		<input name="name"></input>
	// 		<input type="submit"></input>
	// 	</form>
	// 	<ul>
	// 	{
	// 		nameList.map(
	// 			(item) => {return (<li>{item.name}</li>)}
	// 		)
	// 	}
	// 	</ul>
	// 	<p>Result: {result}</p>
	// </>);
// }
// export default App;




