export class CaseHandler {
	constructor(apiUrl) {
		this.apiUrl = apiUrl;
	}

	async getAllCases() {
		try {
			const response = await fetch(`${this.apiUrl}/case/getAllCase`, {
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error fetching cases");
			}
			const data = await response.json();
			return data;
		} catch (error) {
			console.error("Error fetching cases:", error);
			throw error;
		}
	}

	async getCaseByUserID(userID) {
		try {
			const response = await fetch(`${this.apiUrl}/case/getCaseByUserID`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ userID }),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error fetching cases by user ID");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching cases by user ID:", error);
			throw error;
		}
	}

	async getCaseByPatientID(patientID) {
		try {
			const response = await fetch(`${this.apiUrl}/case/getCaseByPatientID`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ patientID }),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error fetching cases by patient ID");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching cases by patient ID:", error);
			throw error;
		}
	}

	async getCaseByID(caseID) {
		try {
			const response = await fetch(`${this.apiUrl}/case/getCaseByID`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ caseID }),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error fetching case by ID");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching case by ID:", error);
			throw error;
		}
	}

	async createCase(caseData) {
		try {
			const response = await fetch(`${this.apiUrl}/case/createCase`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(caseData),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error creating case");
			}
			return await response.json();
		} catch (error) {
			console.error("Error creating case:", error);
			throw error;
		}
	}

	async editCase(caseData) {
		try {
			const response = await fetch(`${this.apiUrl}/case/editCase`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(caseData),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error editing case");
			}
			return await response.json();
		} catch (error) {
			console.error("Error editing case:", error);
			throw error;
		}
	}

	async deleteCaseByID(caseID) {
		try {
			const response = await fetch(`${this.apiUrl}/case/deleteCaseByID`, {
				method: "DELETE",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ caseID }),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error deleting case");
			}
			return await response.json();
		} catch (error) {
			console.error("Error deleting case:", error);
			throw error;
		}
	}
}
