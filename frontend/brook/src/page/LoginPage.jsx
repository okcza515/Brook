import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "../styles/auth.module.css";
import { Input } from "../component/reusable/Input";
import { Label } from "../component/reusable/Label";
import Button from "../component/reusable/Button";
import { useApplication } from "../ApplicationContext";
import { UserRoleName } from "../config/userRole";

const LoginPage = () => {
	const navigate = useNavigate();

	const [error, setError] = useState(null);
	const [isLoading, setIsLoading] = useState(false);

	const { application, setRole, setUserId } = useApplication();

	useEffect(() => {
		if (application.loginHandler.getStatus()) {
			navigate("/");
		}
	}, []);

	async function handleSubmitLogin(event) {
		event.preventDefault();
		const email = event.target.email.value;
		const password = event.target.password.value;

		setIsLoading(true);

		try {
			const response = await application.loginHandler.login(
				email,
				password
			);

			if (response && response.isSuccess) {
				console.log("Login successful", response);
				const role = UserRoleName[response.role] || "missing role";
				setUserId(response.userId.toString());
				setRole(role);
				navigate("/");
				console.log("navigated to homepage");
			} else {
				setError(response.message || "Login failed");
			}
		} catch (error) {
			console.error("Login failed", error);
			setError(
				error.message || "Something went wrong. Please try again."
			);
		} finally {
			setIsLoading(false);
		}
	}
	if (!application.loginHandler.getStatus()) {
		return (
			<>
				<form className={styles.loginForm} onSubmit={handleSubmitLogin}>
					<div className={styles.container}>
						<h1>Login</h1>
						<Label htmlFor="email">Email</Label>
						<Input
							id="email"
							name="email"
							type="email"
							placeholder="Email"
							maxLength={64}
							required
						/>
						<Label htmlFor="password">Password</Label>
						<Input
							id="password"
							name="password"
							type="password"
							placeholder="Password"
							maxLength={128}
							required
						/>
						<Link
							to="/reset-password"
							className={styles.forgotPassword}
						>
							Forgot password?
						</Link>

						<Button
							className={styles.loginButton}
							type="submit"
							disabled={isLoading}
						>
							{isLoading ? "Logging in..." : "Log in"}
						</Button>

						{error && <div className={styles.error}>{error}</div>}

						<div className={styles.footer}>
							<p>
								Don't have an account?{" "}
								<Link
									to="/register"
									className={styles.register}
								>
									Register
								</Link>
							</p>
						</div>
					</div>
				</form>
			</>
		);
	}
};

export default LoginPage;
