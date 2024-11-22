import React from 'react';
// import './component/patientsheet.css'; 

const PatientTable = ({ patients }) => {
  return (
    <div className="patient-table-container">
      <table>
        <thead>
          <tr>
            <th>HN</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Birthdate</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Telephone</th>
            <th>Picture</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.hn}</td>
              <td>{patient.firstName}</td>
              <td>{patient.lastName}</td>
              <td>{patient.birthdate}</td>
              <td>{patient.gender}</td>
              <td>{patient.email}</td>
              <td>{patient.telephone}</td>
              <td>
                <img src={patient.picture} alt={patient.firstName} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientTable;
