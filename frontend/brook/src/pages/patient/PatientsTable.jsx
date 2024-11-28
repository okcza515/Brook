import Button from "../../component/reusable/Button";
import {
	Table,
	TableHeader,
	TableBody,
	TableRow,
	TableHead,
	TableCell,
} from "../../component/reusable/Table";
import styles from "../../styles/page.module.css";

export const PatientsTable = ({ patients, handleDelete, handleEdit, onRowClick }) => {
	const headers = [
		"HN",
		"First Name",
		"Last Name",
		"Birth Date",
		"Gender",
		"Email",
		"Tel",
		"Picture",
	];

	if (patients.length === 0 || !patients) {
		return <>No Patients Found for now</>;
	}

	return (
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
					<TableRow
						key={patient.hn}
						onClick={() => onRowClick(patient.id)}
					>
						<TableCell>{patient.hn}</TableCell>
						<TableCell>{patient.firstname}</TableCell>
						<TableCell>{patient.lastname}</TableCell>
						<TableCell>{patient.dateOfBirth}</TableCell>
						<TableCell>{patient.gender}</TableCell>
						<TableCell>{patient.email}</TableCell>
						<TableCell>{patient.telephone}</TableCell>
						<TableCell>
							<img
								className={styles.PatientPicture}
								src={
									patient.image
										? patient.image // base64 string จาก backend
										: "https://via.placeholder.com/50" // ใช้ placeholder ถ้าไม่มีภาพ
								}
								alt={`${patient.firstname} ${patient.lastname}`}
								
							/>
						</TableCell>
						<TableCell>
						<div className={styles.actionButtons}>
        					<Button
           						type="button"
            					className={styles.editButton}
            					onClick={() => handleEdit(patient)}
        					>
            					Edit
        					</Button>
        					<Button
            					type="button"
            					className={styles.deleteButton}
            					onClick={() => handleDelete(patient.hn)}
        					>
            					Delete
        					</Button>
   						</div>
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	);
};
