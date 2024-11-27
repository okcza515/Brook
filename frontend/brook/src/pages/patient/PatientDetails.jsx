import { useParams, Link } from "react-router-dom";
import PATIENTS from "./mockPatients.json";

const PatientDetails = () => {
	const { patientId } = useParams();
	const patient = PATIENTS.find((patient) => patient.id === patientId);

	if (!patient) {
		return (
			<div style={{ padding: "2rem" }}>
				<h1>Patient Details</h1>
				<div>Patient not found</div>
				<Link to="/patients">See All Patients</Link>
			</div>
		);
	}

	return (
		<div style={{ padding: "2rem" }}>
			<h1>Patient Details</h1>
			<p>
				<strong>ID:</strong> {patient.id}
			</p>
			<p>
				<strong>First Name:</strong> {patient.firstName}
			</p>
			<p>
				<strong>Last Name:</strong> {patient.lastName}
			</p>
			<p>
				<strong>Date of Birth:</strong> {patient.dob}
			</p>
			<p>
				<strong>Email:</strong> {patient.email}
			</p>
			<p>
				<strong>Phone:</strong> {patient.tel}
			</p>
			<p>
				<strong>Address:</strong> {patient.address}
			</p>
		</div>
	);
};

export default PatientDetails;
