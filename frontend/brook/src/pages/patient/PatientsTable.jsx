import { Link } from "react-router-dom";
import {
	Table,
	TableHeader,
	TableBody,
	TableRow,
	TableHead,
	TableCell,
} from "../../component/reusable/Table";
import PATIENTS from "./mockPatients.json";

const PatientsTable = () => {
	return (
		<div style={{ padding: "2rem" }}> 
			<h1>Patients</h1>
			<Table style={{ background: "#f5f5f5", padding: "1rem" }}>
				<TableHeader>
					<TableRow>
						<TableHead>ID</TableHead>
						<TableHead>First Name</TableHead>
						<TableHead>Last Name</TableHead>
						<TableHead>Email</TableHead>
						<TableHead>Phone</TableHead>
						<TableHead>Actions</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{PATIENTS.map((patient) => (
						<TableRow key={patient.id}>
							<TableCell>{patient.id}</TableCell>
							<TableCell>{patient.firstName}</TableCell>
							<TableCell>{patient.lastName}</TableCell>
							<TableCell>{patient.email}</TableCell>
							<TableCell>{patient.tel}</TableCell>
							<TableCell>
								<Link to={`/patients/${patient.id}`}>
									See Details
								</Link>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
};
export default PatientsTable;

// 3 2 4 5 6 1
