import React, { useState } from 'react';
import '../../styles/patientTable.css';
import Button from "../reusable/Button";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "../reusable/Table";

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
      {/* ใช้งาน application prop */}
      <h2>{application?.title || 'Patient List'}</h2>
      <Table className="PatientTable" cellPadding="10" cellSpacing="0">
        <TableHeader>
          <TableRow>
            <TableHead>HN</TableHead>
            <TableHead>First Name</TableHead>
            <TableHead>Last Name</TableHead>
            <TableHead>Birth Date</TableHead>
            <TableHead>Gender</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Tel</TableHead>
            <TableHead>Picture</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {patients.map((patient) => (
            <TableRow key={patient.hn}>
              <TableCell>{patient.hn}</TableCell>
              <TableCell>{patient.firstName}</TableCell>
              <TableCell>{patient.lastName}</TableCell>
              <TableCell>{patient.birthDate}</TableCell>
              <TableCell>{patient.gender}</TableCell>
              <TableCell>{patient.email}</TableCell>
              <TableCell>{patient.tel}</TableCell>
              <TableCell>
                <img
                  className="PatientPicture"
                  src={patient.picture}
                  alt={`${patient.firstName} ${patient.lastName}`}
                />
              </TableCell>
              <TableCell>
                <Button
                  type="button"
                  onClick={() => handleDelete(patient.hn)}
                  className="delete-button"
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default PatientTable;
