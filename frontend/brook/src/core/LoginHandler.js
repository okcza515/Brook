export class LoginHandler {
	constructor(rootURL) {
        this.apiUrl = rootURL;
	}

	// User Login
	async login(userName, password) {
		try {
			const response = await fetch(`${this.apiUrl}/user/login`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					userName,
					password,
				}),
                credentials: 'include',
			});
			if (!response.ok) {
				throw new Error("Error during login");
			}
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
				method: "GET",
                credentials: 'include',
			});
			if (!response.ok) {
				throw new Error("Error during logout");
			}
			return await response.json();
		} catch (error) {
			console.error("Error during logout:", error);
			throw error;
		}
	}
}
