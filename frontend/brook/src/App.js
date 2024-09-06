import { useState, useEffect } from "react";
import { POST } from "./util/RequestUtil";
import { Main3DRenderer } from "./component/renderer/Main3DRenderer";

let ROOT_URL = "http://localhost/";

function App() {
	let application = new BrookApplication(ROOT_URL);

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input name="name"></input>
        <input type="submit"></input>
      </form>
      <ul>
        {nameList.map((item) => {
          return <li>{item.name}</li>;
        })}
      </ul>
      <p>Result: {result}</p>
      <Main3DRenderer />
    </>
  );
}
export default App;
