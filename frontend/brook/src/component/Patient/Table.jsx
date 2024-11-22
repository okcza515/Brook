import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogClose,
  DialogTitle,
  DialogFooter
} from "../reusable/Dialog";
import Button from "../reusable/Button";
import AddPatientsForm from "./AddForm"; // นำเข้า AddPatientsForm ที่เป็นฟอร์มการเพิ่มผู้ป่วย
import '../../styles/patientTable.css';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell
} from "../reusable/Table";

const PatientTable = ({ application }) => {
  const [patients, setPatients] = useState([]); // เริ่มต้นเป็น array ว่าง

  // ดึงข้อมูลผู้ป่วยจาก API
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await fetch('/api/getPatient'); // ดึงข้อมูลจาก API
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json(); // แปลงข้อมูล JSON จาก response
        setPatients(data); // เก็บข้อมูลลงใน state
        //setPatients(response.data);  // เก็บข้อมูลลงใน state
        //console.log(response.data);  // ข้อความที่ส่งกลับจาก backend
      } catch (error) {
        console.error("Error fetching patients:", error);
      }
    };

    fetchPatients(); // เรียกใช้ฟังก์ชันดึงข้อมูล
  }, []);  // ใช้ [] เพื่อให้ทำงานแค่ครั้งเดียวตอน component mount

  const headers = ["HN", "First Name", "Last Name", "Birth Date", "Gender", "Email", "Tel", "Picture"];

  return (
    <div className="patient-table">
      <div className="button-container">
        <Dialog>
          <DialogTrigger asChild>
            <Button className="add-button">Add Patient</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Patient</DialogTitle>
            </DialogHeader>
            <AddPatientsForm application={application} /> {/* ย้ายมาใส่ใน DialogContent */}
            <DialogFooter>
              <DialogClose asChild>
                <Button>Close</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

      </div>

      <Table>
        <TableHeader>
          <TableRow>
            {headers.map((header, index) => (
              <TableHead key={index}>{header}</TableHead>
            ))}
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
                  src={patient.picture || 'https://via.placeholder.com/50'}  // กรณีไม่มีภาพให้ใช้ placeholder
                  alt={`${patient.firstName} ${patient.lastName}`}
                />
              </TableCell>
              <TableCell>
                <Button type="button" className="delete-button">Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default PatientTable;
