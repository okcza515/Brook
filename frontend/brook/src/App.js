function App() {
  function handleSubmit(event){
      event.preventDefault();
      let name = event.target.name.value;
      // let data = ("name" : name)
      console.log(name);
  }

	return (<>
		<form onSubmit={handleSubmit} >
			<input name="name"></input>
			<input type="submit"></input>
		</form>
	</>);
}
export default App;
