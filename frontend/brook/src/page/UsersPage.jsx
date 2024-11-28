import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/auth.module.css";
import Button from "../component/reusable/Button";

export function UsersPage({ application }) {
	const [patients, setPatients] = useState([]);
	const [error, setError] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const navigate = useNavigate();

	useEffect(() => {
		async function fetchUsers() {
			try {
				const response = await application.userHandler.getAllUser();
				setUsers(response);
			} catch (error) {
				setError("Unable to fetch users. Please try again later.");
			} finally {
				setIsLoading(false);
			}
		}

		fetchUsers();
	}, []);

	return (
		<div>
			<h1>All Users</h1>
			{patients.length > 0 ? (
				<ul className={styles.patientsList}>
					{patients.map((patient) => (
						<li key={patient.id} className={styles.patientItem}>
							<p>Name: {patient.firstName + "  " + patient.lastName}</p>
							<p>Email: {patient.email}</p>
							<Button
								className={styles.detailsButton}
								onClick={() => navigate(`/patients/${patient.id}`)}
							>
								View Details
							</Button>
						</li>
					))}
				</ul>
			) : (
				<div className={styles.noPatients}>No users found.</div>
			)}
		</div>
	);
}