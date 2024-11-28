import { env } from "../config/env";

export class PhaseHandler {
	constructor(apiUrl) {
		this.apiUrl = apiUrl;
	}

	// Success
	async getAllPhase() {
		console.log("begin call")
		try {
			const response = await fetch(
				`${env.REACT_APP_API_PATH}/phase/getAllPhase`,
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

	// Not Success
	async addPhase(dialogInput) {
		console.log("call addPhase success")
		if (dialogInput.trim()) {
			const newPhase = {
				phaseName: dialogInput, // Only include phaseName
			};

			try {
				const response = await fetch(
					`${env.REACT_APP_API_PATH}/phase/createPhase`,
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
				"คุณแน่ใจหรือไม่ว่าต้องการลบ phase นี้?"
			);

			if (!isConfirmed) {
				// หากผู้ใช้ยกเลิก ไม่ต้องดำเนินการต่อ
				return;
			}
			// ส่งคำขอ DELETE ไปยัง Flask API
			const response = await fetch(
				`${env.REACT_APP_API_PATH}/phase/delete/${id}`,
				{
					method: "DELETE", // ใช้ HTTP method DELETE
				}
			);
			if (!response.ok) {
				throw new Error("Failed to delete phase");
			}
			return await response.json();
			// const updatedPhases = phases.filter((phase) => phase.id !== id);
			// setPhases(updatedPhases);
		} catch (error) {
			console.error("Error deleting task:", error);
			throw error;
		}
	}

	async deletePhase(id) {}
}
