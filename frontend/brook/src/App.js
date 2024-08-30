// <<<<<<< HEAD
// import React from 'react';
// import { BrowserRouter as Router, Route, Routes, useNavigate } from 'react-router-dom';
// import PatientDetail from './components/PatientDetail';

// function App() {
//     const navigate = useNavigate();

//     const handleClick = () => {
//         const hospitalNo = 1234;  // This is the hospital number you want to pass
//         navigate(`/patient/${hospitalNo}`);  // Navigates to the PatientDetail with hospitalNo in the URL
//     };

//     return (
//         <div>
//             <button onClick={handleClick}>Show Patient Details</button>
//         </div>
//     );
// }

// export default function MainApp() {
//     return (
//         <Router>
//             <Routes>
//                 <Route path="/" element={<App />} />
//                 <Route path="/patient/:hospitalNo" element={<PatientDetail />} />
//             </Routes>
//         </Router>
//     );
// }
// =======
function App() {
  function handlesubmit(event){
    event.preventDefault(); //make MPA to SPA
    
    let name = event.target.name.value;
    let data = {'name': name};// get string(object)
    // let data = {name}; // get object
    console.log(data);
  }

	return (<>
		<form onSubmit={handlesubmit}>
			<input name="name"></input>
			<input type="submit"></input>
		</form>
	</>);
}
export default App;
// >>>>>>> b5b25e860a771458177385b4caae1fbbc2c328a0
