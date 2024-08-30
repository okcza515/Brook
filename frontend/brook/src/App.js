function App() {
	function handleSumbit(event){
		let name = event.target.name.value;
		let data = {name};
		event.preventDefault();
		console.log(data);
	}
	
	return (<>
		<form onSubmit={handleSumbit}>
			<input name="name"></input>
			<input type="submit"></input>
		</form>
	</>);
}
export default App;
