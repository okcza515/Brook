import { useState, useEffect } from "react";
import Button from "../../component/reusable/Button";
import {
	Dialog,
	DialogTrigger,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "../../component/reusable/Dialog";

import { useApplication } from "../../ApplicationContext";
import { PatientsTable } from "./PatientsTable";
import AddPatientsForm from "../../component/Patient/AddForm";
import styles from "../../styles/page.module.css";

const PatientPage = () => {
	const { application } = useApplication();
	const [patients, setPatients] = useState([]);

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
						<AddPatientsForm />
					</DialogContent>
				</Dialog>
			</div>

			<PatientsTable patients={patients} handleDelete={handleDelete} />
		</div>
	);
};

export default PatientPage;
