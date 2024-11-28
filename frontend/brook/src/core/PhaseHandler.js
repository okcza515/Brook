import { env } from "../config/env";

export class PhaseHandler {
	constructor(apiUrl) {
		this.apiUrl = apiUrl;
	}

	async getAllPhase() {
		console.log("begin call")
		console.log(`${this.apiUrl}/phase/getAllPhase`)
		try {
			const response = await fetch(
				`${this.apiUrl}/phase/getAllPhase`,
				{
					method: "GET",
					headers: {
						"Content-Type": "application/json",
					},
				}
			);
			console.log("from Phase Handler",response);
			if (!response.ok) {
				throw new Error("Error fetching tasks");
			}

			const data = await response.json();
			return data;
		} catch (error) {
			console.error("Error fetching tasks:", error);
			return []; // Return an empty array in case of error
		}
	}

	async getPhaseByPhaseId(phaseId) {
		console.log("from getPhaseByPhaseId", phaseId)
		try {
			const response = await fetch(`${this.apiUrl}/phase/getPhaseByPhaseId`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ phaseId }),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error fetching phase by ID");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching phase by ID:", error);
			throw error;
		}
	}

	async getPhaseByCaseId(caseId) {
		console.log("begin call to getPhaseByCaseId");
		try {
			const response = await fetch(
				`${this.apiUrl}/phase/getPhaseByCaseId`,
				{
					method: "POST", // Change method to POST
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ caseId }), // Send case ID in the body
				}
			);
	
			console.log("from Phase Handler", response);
	
			if (!response.ok) {
				throw new Error("Error fetching phase by case ID");
			}
	
			const data = await response.json();
			return data;
		} catch (error) {
			console.error("Error fetching phase by case ID:", error);
			return []; // Return an empty array in case of error
		}
	}
	
	async addPhase(dialogInput, caseId) {
		console.log("call addPhase success")
		console.log("case id = ", caseId)
		if (dialogInput.trim()) {
			const newPhase = {
				phaseName: dialogInput, // Only include phaseName
				caseId: caseId
			};

			try {
				const response = await fetch(
					`${this.apiUrl}/phase/createPhase`,
					{
						method: "POST",
						headers: {
							"Content-Type": "application/json",
						},
						body: JSON.stringify(newPhase),
					}
				);

				// Check for successful response
				if (!response.ok) {
					const errorMessage = await response.text(); // Get detailed error message
					console.error(
						`Error creating task: ${response.status} - ${errorMessage}`
					);
					throw new Error("Error creating task");
				}
				window.location.reload();
				return await response.json();
			} catch (error) {
				console.error("Error creating task:", error);
				throw error; // Re-throw error to propagate
			}
		}
	}

	// Not Success
	async deletePhase(id) {
		try {
			// แสดงการยืนยันก่อนลบ
			const isConfirmed = window.confirm(
				'Are you sure to delete this phase?'
			);

			if (!isConfirmed) {
				// หากผู้ใช้ยกเลิก ไม่ต้องดำเนินการต่อ
				return;
			}
			// ส่งคำขอ DELETE ไปยัง Flask API
			const response = await fetch(
				`${this.apiUrl}/phase/delete/${id}`,
				{
					method: "DELETE", // ใช้ HTTP method DELETE
				}
			);
			if (!response.ok) {
				throw new Error("Failed to delete phase");
			}
			window.location.reload();
			return await response.json();
			// const updatedPhases = phases.filter((phase) => phase.id !== id);
			// setPhases(updatedPhases);
		} catch (error) {
			console.error("Error deleting task:", error);
			throw error;
		}
	}

	async handleSaveEdit(editInput, id){
		// Create the payload for the API request
		const payload = {
			id: id,
			phaseName: editInput, // The updated phase name
		};
	
		try {
			// Send the POST request to the Flask API
			
			const response = await fetch(`${this.apiUrl}/phase/editPhase`, {
				method: "POST", // Change method to POST
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(payload), // Convert the payload to JSON format
			});
			if (!response.ok) {
				throw new Error("Failed to delete phase");
			}
			window.location.reload();
			return await response.json();
		} catch (error) {
			console.error("Error while updating phase:", error);
		}
	};

}
