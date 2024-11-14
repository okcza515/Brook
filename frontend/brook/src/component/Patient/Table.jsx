import React, { useState } from 'react';
import '../../styles/patientTable.css';
import Button from "../reusable/Button";

const PatientTable = ({ application }) => {
  const [patients, setPatients] = useState([
    {
      hn: '001',
      firstName: 'John',
      lastName: 'Doe',
      birthDate: '1990-01-01',
      gender: 'Male',
      email: 'john.doe@example.com',
      tel: '012-345-6789',
      picture: 'https://via.placeholder.com/50',
    },
    {
      hn: '002',
      firstName: 'Jane',
      lastName: 'Smith',
      birthDate: '1985-05-15',
      gender: 'Female',
      email: 'jane.smith@example.com',
      tel: '987-654-3210',
      picture: 'https://via.placeholder.com/50',
    },
  ]);

  // Handler to delete a patient entry
  const handleDelete = (hn) => {
    setPatients(patients.filter((patient) => patient.hn !== hn));
  };

  return (
    <div className="table-container">
      <table className="PatientTable" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>HN</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Birth Date</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Tel</th>
            <th>Picture</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.hn}>
              <td>{patient.hn}</td>
              <td>{patient.firstName}</td>
              <td>{patient.lastName}</td>
              <td>{patient.birthDate}</td>
              <td>{patient.gender}</td>
              <td>{patient.email}</td>
              <td>{patient.tel}</td>
              <td>
                <img
                  className="PatientPicture"
                  src={patient.picture}
                  alt={`${patient.firstName} ${patient.lastName}`}
                />
              </td>
              <td>
                <Button 
                  type="button" 
                  onClick={() => handleDelete(patient.hn)} 
                  className="delete-button"
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientTable;
