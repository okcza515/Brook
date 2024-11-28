export class LoginHandler {
	constructor(rootURL) {
		this.apiUrl = rootURL;
		this.status = false;
	}

	// User Login
	async login(email, password) {
		try {
			console.log(this.apiUrl);
			const response = await fetch(`${this.apiUrl}/user/login`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					email,
					password,
				}),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error during login");
			}
			this.status = true;

			return await response.json();
		} catch (error) {
			console.error("Error during login:", error);
			throw error;
		}
	}

	// User Logout
	async logout() {
		try {
			const response = await fetch(`${this.apiUrl}/user/logout`, {
				method: "POST",
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error during logout");
			}
			localStorage.removeItem("userId");
			localStorage.removeItem("role");
			this.status = false;
			return await response.json();
		} catch (error) {
			console.error("Error during logout:", error);
			throw error;
		}
	}
	getStatus() {
		return this.status;
	}
}
