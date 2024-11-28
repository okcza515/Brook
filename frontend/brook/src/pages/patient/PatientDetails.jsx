import { CasesTable } from "../../page/CasesTable";
import { useApplication } from "../../ApplicationContext";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const PatientDetails = () => {
	const { application } = useApplication();
	const [patient, setPatient] = useState();
	const { patientId } = useParams();

	useEffect(() => {
		async function fetchData() {
			try {
				const patientData = await application.patientHandler.getPatientByPatientId(patientId);
				setPatient(patientData);
			} catch (error) {
				console.log("Error fetching patient:", error);
			}
		}

		fetchData();
	}, [patientId]);

	if (!patient) {
		return <div>Loading patient details...</div>;
	}

	return (
		<>
			<div>Patient Details for ID: {patient.id}</div>
			<CasesTable patient={patient}/>
		</>
	);
};

export default PatientDetails;
