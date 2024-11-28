import { useState, useEffect } from "react";
import Button from "../../component/reusable/Button";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell
} from "../../component/reusable/Table";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogClose,
  DialogTitle,
  DialogFooter
} from "../../component/reusable/Dialog";
import { useApplication } from "../../ApplicationContext";
import AddPatientsForm from "../../component/Patient/AddForm";
import styles from "../../styles/page.module.css";


const PatientPage = () => {
  const application = useApplication();
  const [patients, setPatients] = useState([]);
  const headers = ["HN", "First Name", "Last Name", "Birth Date", "Gender", "Email", "Tel", "Picture"];


  useEffect(() => {
    async function fetchPatients() {
      try {
        const response = await application.patientHandler.getAllPatient();
        setPatients(response.data);
      } catch (error) {
        console.error("Error fetching patients:", error);
      }
    }
    fetchPatients();
  }, [application.patientHandler]);

  const handleDelete = async (hn) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this patient?");
    if (!confirmDelete) return;
  
    try {
      const result = await application.patientHandler.deletePatientByHN(hn);  // ส่ง hn ไปที่ backend
      if (result.success) {
        alert(result.message);
        setPatients((prev) => prev.filter((patient) => patient.hn !== hn)); // Update UI
      } else {
        alert(`Failed to delete patient: ${result.message}`);
      }
    } catch (error) {
      console.error("Error deleting patient:", error);
      alert("An unexpected error occurred.");
    }
  };  

  return (
    <div className={styles.page}>
      <div className={styles.headerContainer}>
        <h1>Patients</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Patient</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Patient</DialogTitle>
            </DialogHeader>
            <AddPatientsForm application={application} className="dialog-form-container" />
            <DialogFooter>
              {/* <DialogClose asChild>
                <Button>Close</Button>
              </DialogClose> */}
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
                <Button type="button" className={styles.deleteButton} onClick={() => handleDelete(patient.hn)} >Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default PatientPage;