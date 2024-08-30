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

import React from 'react';
import PatientTable from './component/patientsheet.jsx';
import './component/patientsheet.css';

const App = () => {
  const patients = [
    {
      id: 1,
      hn: "P001",
      firstName: "John",
      lastName: "Doe",
      birthdate: "1990-01-01",
      gender: "Male",
      email: "johndoe@kmail.com",
      telephone: "1234567890",
      picture: "patient1.jpg"
    },
    {
      id: 2,
      hn: "P002",
      firstName: "Pete",
      lastName: "Long",
      birthdate: "1986-08-07",
      gender: "Male",
      email: "Pete@kmail.com",
      telephone: "1234577890",
      picture: "patient2.jpg"
    },
    {
      id: 3,
      hn: "P003",
      firstName: "Mark",
      lastName: "Gol",
      birthdate: "1996-08-07",
      gender: "Male",
      email: "Mark@kmail.com",
      telephone: "0634577890",
      picture: "patient3.jpg"
    },
    {
      id: 4,
      hn: "P004",
      firstName: "Pom",
      lastName: "Vich",
      birthdate: "1996-08-07",
      gender: "Male",
      email: "Pommy@kmail.com",
      telephone: "0754577890",
      picture: "patient4.jpg"
    },
  ];

  return (
    <div>
      <h1>Patient Information</h1>
      <PatientTable patients={patients} />
    </div>
  );
};

export default App;




