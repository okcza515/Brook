import { useState } from 'react'
import './App.css';

function App() {
  const [count, setCount] = useState(0)
  function handleClick() {
    setCount(count + 1);
  }
  return (
    <div className="App">
      <button onClick={()=> handleClick()}>
        you pressed me {count} time
      </button>
    </div>
  );
}

export default App;
