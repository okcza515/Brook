export class PasswordResetHandler {
	constructor(rootURL) {
		this.apiUrl = rootURL;
	}

	async resetPassword(newPassword) {
		try {
			const response = await fetch(`${this.apiUrl}/user/reset-password`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					newPassword,
				}),
                credentials: 'include',
			});

			const data = await response.json();

			if (!response.ok) {
				throw new Error(data.message || "Failed to reset password");
			}

			return { isSuccess: true, message: "Password reset successful!" };
		} catch (error) {
			console.error("Password reset error:", error);
			return { isSuccess: false, message: error.message };
		}
	}
}
