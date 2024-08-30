function App() {
  function handleSubmit(event){
      event.preventDefault();
      // console.log(event);
      let name = event.target.name.value;
      let data = {name};
      console.log(data);
  }

	return (<>
		<form onSubmit={handleSubmit}>
			<input name="name"></input>
			<input type="submit"></input>
		</form>
	</>);
}
export default App;




