<<<<<<< HEAD
    // import logo from './logo.svg';
    // import './App.css';

    // function App() {
    //   return (
    //     <div className="App">
    //       <header className="App-header">
    //         <img src={logo} className="App-logo" alt="logo" />
    //         <p>
    //           Edit <code>src/App.js</code> and save to reload.
    //         </p>
    //         <a
    //           className="App-link"
    //           href="https://reactjs.org"
    //           target="_blank"
    //           rel="noopener noreferrer"
    //         >
    //           Learn React
    //         </a>
    //       </header>
    //     </div>
    //   );
    // }

    // export default App;



    import { useState } from 'react';

    export default function Counter() {
      const [count, setCount] = useState(0);

      function handleClick() {
        setCount(count + 1);
      }

    return (
      <button onClick={handleClick}>
        you pressed me {count} times
      </button>
    );

    }


// import React from 'react';
// import UserProfile from './component/UserProfile.jsx'


// const UserProfile = () => {
//     return(
//         <div>
//           <UserProfile/>
//         </div>
//     )
// }

// export default UserProfile



// import { div } from 'three/webgpu'
// import './App.css'

// functuion append() {
//   return(
//     <div className='App'>

//     </div>
//   )
// }

// expert defalt
=======
function App() {
	return (<>
		<form >
			<input name="name"></input>
			<input type="submit"></input>
		</form>
	</>);
}
export default App;
>>>>>>> b5b25e860a771458177385b4caae1fbbc2c328a0
