export class UserHandler {
	constructor(rootURL) {
		this.apiUrl = rootURL;
	}

	// Create User
	async register(firstName, lastName, email, password) {
		try {
			const response = await fetch(`${this.apiUrl}/user/register`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					firstName,
					lastName,
					email,
					password,
				}),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error during registration");
			}
			return await response.json();
		} catch (error) {
			console.error("Error during registration:", error);
			throw error;
		}
	}

	// Get All User
	async getAllUser() {
		try {
			const response = await fetch(`${this.apiUrl}/user/getAllUser`, {
				method: "POST",
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error fetching users");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching users:", error);
			throw error;
		}
	}

	// Delete User By ID
	async deleteUserByID(userId) {
		try {
			const response = await fetch(`${this.apiUrl}/user/deleteUserByID`, {
				method: "DELETE",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ userId }),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error deleting user");
			}
			return await response.json();
		} catch (error) {
			console.error("Error deleting user:", error);
			throw error;
		}
	}

	// Checking if username exists
	async getUserByName(userName) {
		try {
			const response = await fetch(`${this.apiUrl}/user/getUserByName`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ userName }),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error fetching user by username");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching user by username:", error);
			throw error;
		}
	}

	async getUserByUserId(userId) {
		try {
			const response = await fetch(`${this.apiUrl}/user/getUserByUserId`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ userId }),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error fetching user by userId");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching user by userId:", error);
			throw error;
		}
	}

	async getAllRole() {
		try {
			const response = await fetch(`${this.apiUrl}/user/getAllRole`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error fetching all role");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching all role:", error);
			throw error;
		}
	}
}
