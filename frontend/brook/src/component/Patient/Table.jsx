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
import { env } from "../../config/env";

const PatientTable = ({ application }) => {
  const [patients, setPatients] = useState([]); // เริ่มต้นเป็น array ว่าง

  // ดึงข้อมูลผู้ป่วยจาก API
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await fetch(`${env.REACT_APP_API_PATH}/getPatient`); // ใช้ API Path จาก env
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json(); // แปลงข้อมูล JSON จาก response
        // console.log(data);
        if (data.isSuccess) {
          setPatients(data.data); // เก็บข้อมูลจาก result.data ลงใน state
        } else {
          console.error("Failed to fetch patients:", data);
        }
        // setPatients(data); // เก็บข้อมูลลงใน state
      } catch (error) {
        console.error("Error fetching patients:", error);
      }
    };

    fetchPatients(); // เรียกใช้ฟังก์ชันดึงข้อมูล
  }, []);  // ใช้ [] เพื่อให้ทำงานแค่ครั้งเดียวตอน component mount

  const headers = ["HN", "First Name", "Last Name", "Birth Date", "Gender", "Email", "Tel", "Picture"];

  return (
    <div className="patient-table">
      <div className="header-container">
        <div className="title">Patients</div>
        <div className="button-container">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="add-button">Add Patient</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Patient</DialogTitle>
              </DialogHeader>
              <AddPatientsForm application={application} />
              <DialogFooter>
                <DialogClose asChild>
                  <Button>Close</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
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
          {Array.isArray(patients) && patients.map((patient) => (
            <TableRow key={patient.hn}>
              <TableCell>{patient.hn}</TableCell>
              <TableCell>{patient.firstname}</TableCell>
              <TableCell>{patient.lastname}</TableCell>
              <TableCell>{patient.dateOfBirth}</TableCell>
              <TableCell>{patient.gender}</TableCell>
              <TableCell>{patient.email}</TableCell>
              <TableCell>{patient.telephone}</TableCell>
              <TableCell>
                <img
                  className="PatientPicture"
                  src={patient.image || "https://via.placeholder.com/50"}
                  alt={`${patient.firstname} ${patient.lastname}`}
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
