import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import styles from "../styles/nav.module.css";
import Button from "./reusable/Button";
import { useApplication } from "../ApplicationContext";

export const NavigationBar = () => {
	const { application } = useApplication();
	const [error, setError] = useState(null);
	const navigate = useNavigate();

	async function handleLogout(event) {
		event.preventDefault();
		try {
			await application.loginHandler.logout();
			navigate("/login");
		} catch (error) {
			console.error("Logout failed", error);
			setError(
				error.message || "Something went wrong. Please try again."
			);
		}
	}

	return (
		<nav>
			<ul className={styles.navList}>
				<li>
					<h1>OSSEO</h1>
				</li>
				<li>
					<NavLink
						to="/"
						className={({ isActive }) =>
							isActive ? styles.activeLink : ""
						}
					>
						Patients
					</NavLink>
				</li>
				<li>
					<NavLink
						to="/technicians"
						className={({ isActive }) =>
							isActive ? styles.activeLink : ""
						}
					>
						Technicians
					</NavLink>
				</li>
				<li>
					<NavLink
						to="/doctors"
						className={({ isActive }) =>
							isActive ? styles.activeLink : ""
						}
					>
						Doctors
					</NavLink>
				</li>
				<li className={styles.logoutButton}>
					<Button onClick={handleLogout}>Logout</Button>
				</li>
			</ul>

			{error && <div className={styles.error}>{error}</div>}
		</nav>
	);
};
