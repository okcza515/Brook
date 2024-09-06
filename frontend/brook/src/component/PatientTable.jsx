import React from 'react';
import './App.css'; // ตรวจสอบว่าคุณได้ import ไฟล์ CSS เข้ามาด้วย

const PatientTable = () => {
  const patients = [
    {
      hn: '001',
      firstName: 'John',
      lastName: 'Doe',
      birthDate: '1990-01-01',
      gender: 'Male',
      email: 'john.doe@example.com',
      tel: '012-345-6789',
      picture: 'https://via.placeholder.com/50', // ใช้ลิงก์ placeholder หรือ URL ของรูปจริง
    },
    {
      hn: '002',
      firstName: 'Jane',
      lastName: 'Smith',
      birthDate: '1985-05-15',
      gender: 'Female',
      email: 'jane.smith@example.com',
      tel: '987-654-3210',
      picture: 'https://via.placeholder.com/50', // ใช้ลิงก์ placeholder หรือ URL ของรูปจริง
    },
    // สามารถเพิ่มข้อมูลผู้ป่วยเพิ่มเติมได้ที่นี่
  ];

  return (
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
        </tr>
      </thead>
      <tbody>
        {patients.map((patient, index) => (
          <tr key={index}>
            <td>{patient.hn}</td>
            <td>{patient.firstName}</td>
            <td>{patient.lastName}</td>
            <td>{patient.birthDate}</td>
            <td>{patient.gender}</td>
            <td>{patient.email}</td>
            <td>{patient.tel}</td>
            <td>
              <img className="PatientPicture" src={patient.picture} alt={`${patient.firstName} ${patient.lastName}`} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PatientTable;
