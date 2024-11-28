export class CaseHandler {
	constructor(rootURL) {
		this.rootURL = rootURL;
	}

	async getAllCase() {
		try {
			const response = await fetch(`${this.rootURL}/case/getAllCase`, {
				credentials: "include",
			});
			if (!response.ok) {
				const errorData = await response.json();
				throw new Error(errorData.message || "Error fetching cases");
			}
			const data = await response.json();
			return data;
		} catch (error) {
			console.error("Error fetching cases:", error);
			throw error;
		}
	}

	async getCaseByUserId(userId) {
		try {
			const response = await fetch(
				`${this.rootURL}/case/getCaseByUserId`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ userId }),
					credentials: "include",
				}
			);
			if (!response.ok) {
				throw new Error("Error fetching cases by user ID");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching cases by user ID:", error);
			throw error;
		}
	}

	async getAllCaseByPatientId(patientId) {
		try {
			const response = await fetch(
				`${this.rootURL}/case/getAllCaseByPatientId`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ patientId }),
					credentials: "include",
				}
			);
			if (!response.ok) {
				throw new Error("Error fetching cases by patient ID");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching cases by patient ID:", error);
		}
	}

	async getCaseByCaseId(caseId) {
		try {
			const response = await fetch(
				`${this.rootURL}/case/getCaseByCaseId`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ caseId }),
					credentials: "include",
				}
			);
			if (!response.ok) {
				throw new Error("Error fetching case by ID");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching case by ID:", error);
			throw error;
		}
	}

	async getAddCaseOptions() {
		try {
			const response = await fetch(
				`${this.rootURL}/case/getOptions/DoctorsAndTechs`,
				{
					method: "GET",
					headers: {
						"Content-Type": "application/json",
					},
					credentials: "include",
				}
			);
			if (!response.ok) {
				throw new Error("Error getting add case option");
			}
			const { data } = await response.json();
			return data;
		} catch (error) {
			console.error("Error getting add case option", error);
			throw error;
		}
	}

	async createCase(caseData) {
		try {
			const response = await fetch(`${this.rootURL}/case/createCase`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(caseData),
				credentials: "include",
			});
			if (!response.ok) {
				const errorMessage = await response.text();
				console.error("Error response:", errorMessage);
			}
			const jsonRes = await response.json();
			return jsonRes;
		} catch (error) {
			console.error("Error creating case:", error);
			throw error;
		}
	}

	async editCase(caseData) {
		try {
			const response = await fetch(`${this.rootURL}/case/editCase`, {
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

	async deleteCaseByCaseId(caseId) {
		try {
			const response = await fetch(
				`${this.rootURL}/case/deleteCaseByCaseId`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ caseId }),
					credentials: "include",
				}
			);
			if (!response.ok) {
				throw new Error("Error deleting case");
			}
			return await response.json();
		} catch (error) {
			console.error("Error deleting case:", error);
			throw error;
		}
	}

	async addCaseMember(memberData) {
		try {
			const response = await fetch(`${this.rootURL}/case/addCaseMember`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(memberData),
				credentials: "include",
			});

			if (!response.ok) {
				const errorMessage = await response.text();
				console.error("Error response:", errorMessage);
				throw new Error(
					`Error adding case member: ${response.status} - ${errorMessage}`
				);
			}
			return await response.json();
		} catch (error) {
			console.error("Error adding case member:", error);
			throw error;
		}
	}
}
