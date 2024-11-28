import { useState, useEffect } from "react";
import Button from "../../component/reusable/Button";
import {
	Table,
	TableHeader,
	TableBody,
	TableRow,
	TableHead,
	TableCell,
} from "../../component/reusable/Table";
import {
	Dialog,
	DialogTrigger,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "../../component/reusable/Dialog";
import { useApplication } from "../../ApplicationContext";
import AddPatientsForm from "../../component/Patient/AddForm";
import styles from "../../styles/page.module.css";
import { useNavigate } from "react-router-dom";
import { PatientsTable } from "./PatientsTable";
import EditPatientsForm from "../../component/Patient/EditForm";

const PatientPage = () => {
	const { application } = useApplication();
	const navigate = useNavigate();
	const [patients, setPatients] = useState([]);
	const [selectedPatient, setSelectedPatient] = useState(null);

	const fetchPatients = async () => {
		try {
			const response = await application.patientHandler.getAllPatient();
			setPatients(response.data);
		} catch (error) {
			console.error("Error fetching patients:", error);
		}
	};

	const handleEditClick = (patient) => {
		setSelectedPatient(patient); // Set the selected patient data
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

	const seePatientCases = (id) => {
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

			<PatientsTable
				patients={patients}
				handleDelete={handleDelete}
				handleEdit={handleEditClick}
				onRowClick={seePatientCases}
			/>
			{selectedPatient && (
    			<Dialog open={true} onOpenChange={() => setSelectedPatient(null)}>
        			<DialogContent>
            			<DialogHeader>
                			<DialogTitle>Edit Patient</DialogTitle>
            			</DialogHeader>
            			<EditPatientsForm
                			application={application}
                			patientData={selectedPatient}
                			onSubmit={fetchPatients}
                			onClose={() => setSelectedPatient(null)}
            			/>
        			</DialogContent>
    			</Dialog>
			)}
		</div>
	);
};

export default PatientPage;
