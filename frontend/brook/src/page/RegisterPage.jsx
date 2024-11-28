import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "../styles/auth.module.css";
import { Label } from "../component/reusable/Label";
import { Input } from "../component/reusable/Input";
import Button from "../component/reusable/Button";
import { useApplication } from "../ApplicationContext";

const RegisterPage = () => {
	const { application, userId } = useApplication();
	const [error, setError] = useState(null);
	const [isLoading, setIsLoading] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		if (userId) {
			return navigate("/");
		}
	});

	async function handleSubmitRegister(event) {
		event.preventDefault();
		const firstName = event.target.firstName.value;
		const lastName = event.target.lastName.value;
		const email = event.target.email.value;
		const password = event.target.password.value;

		setIsLoading(true);

		try {
			const response = await application.userHandler.register(
				firstName,
				lastName,
				email,
				password
			);

			if (response && response.isSuccess) {
				console.log("Registration successful", response);
				navigate("/login");
			} else {
				setError(response.message || "Registration failed");
			}
		} catch (error) {
			console.error("Registration failed", error);
			setError("Something went wrong. Please try again.");
		} finally {
			setIsLoading(false);
		}
	}
	if (!userId) {
		return (
			<>
				<form
					className={styles.registerForm}
					onSubmit={handleSubmitRegister}
				>
					<div className={styles.container}>
						<h1>Register</h1>
						<div className={styles.nameFields}>
							<div className={styles.firstNameField}>
								<Label
									className={styles.label}
									htmlFor="firstName"
								>
									First Name
								</Label>
								<Input
									id="firstName"
									name="firstName"
									type="text"
									placeholder="First Name"
									maxLength={64}
									required
								/>
							</div>
							<div className={styles.lastNameField}>
								<Label
									className={styles.label}
									htmlFor="lastName"
								>
									Last Name
								</Label>
								<Input
									id="lastName"
									name="lastName"
									type="text"
									placeholder="Last Name"
									maxLength={64}
									required
								/>
							</div>
						</div>

						<Label className={styles.label} htmlFor="email">
							Email
						</Label>
						<Input
							id="email"
							name="email"
							type="email"
							placeholder="Email"
							maxLength={128}
							required
						/>

						<Label className={styles.label} htmlFor="password">
							Password
						</Label>
						<Input
							id="password"
							name="password"
							type="password"
							placeholder="Password"
							maxLength={128}
							required
						/>

						<Button
							className={styles.registerButton}
							type="submit"
							disabled={isLoading}
						>
							{isLoading ? "Registering..." : "Register"}
						</Button>

						{error && <div className={styles.error}>{error}</div>}

						<div className={styles.footer}>
							<p>
								Already have an account?{" "}
								<Link to="/login" className={styles.login}>
									Log in
								</Link>
							</p>
						</div>
					</div>
				</form>
			</>
		);
	}
};

export default RegisterPage;
