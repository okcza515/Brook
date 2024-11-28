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
import { useNavigate } from "react-router-dom";

const PatientPage = () => {
	const application = useApplication();
  const [patients, setPatients] = useState([]); 
	const headers = ["HN", "First Name", "Last Name", "Birth Date", "Gender", "Email", "Tel", "Picture"];
  const navigate = useNavigate();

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
  
  const handlePatientCase = (id) => {
    navigate(`/patients/${id}`);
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
            <AddPatientsForm application={application} />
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
        {Array.isArray(patients) && patients.map((patient) => (
            <TableRow key={patient.hn} onClick={() => handlePatientCase(patient.id)}>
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
                <Button type="button" className={styles.deleteButton}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default PatientPage;