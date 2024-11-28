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
	DialogTitle
} from "../../component/reusable/Dialog";
import { useApplication } from "../../ApplicationContext";
import AddPatientsForm from "../../component/Patient/AddForm";
import styles from "../../styles/page.module.css";
import { useNavigate } from "react-router-dom";
import { PatientsTable } from "./PatientsTable";

const PatientPage = () => {
	const { application } = useApplication();
	const [patients, setPatients] = useState([]);
	const headers = ["HN", "First Name", "Last Name", "Birth Date", "Gender", "Email", "Tel", "Picture"];
  	const navigate = useNavigate();

	const fetchPatients = async () => {
		try {
			const response = await application.patientHandler.getAllPatient();
			setPatients(response.data);
		} catch (error) {
			console.error("Error fetching patients:", error);
		}
	};

	const handleDelete = async (hn) => {
		const confirmDelete = window.confirm(
			"Are you sure you want to delete this patient?"
		);
		if (!confirmDelete) return;

		try {
			const result = await application.patientHandler.deletePatientByHN({
				hn: hn,
			});
			if (result.success) {
				alert(result.message);
				setPatients((prev) =>
					prev.filter((patient) => patient.hn !== hn)
				);
			} else {
				alert(`Failed to delete patient: ${result.message}`);
			}
		} catch (error) {
			console.error("Error deleting patient:", error);
			alert("An unexpected error occurred.");
		}
	};

	useEffect(() => {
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
					</DialogContent>
				</Dialog>
			</div>

			<PatientsTable patients={patients} handleDelete={handleDelete}/>
		</div>
  	);
};

export default PatientPage;
