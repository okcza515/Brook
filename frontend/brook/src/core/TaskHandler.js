export class TaskHandler {
	constructor(rootURL) {
		this.apiUrl = rootURL;
	}

	// Get All Tasks
	async getAllTasks() {
		try {
			const response = await fetch(`${this.apiUrl}/task/getAllTask`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				credentials: "include",
			});
			if (!response.ok) {
				const errorData = await response.json();
				throw new Error(errorData.message || "Error fetching tasks");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching tasks:", error);
			throw error;
		}
	}

	// Get Task By ID
	async getTaskById(taskId) {
		try {
			const response = await fetch(`${this.apiUrl}/task/getTaskById`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ taskId }),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error fetching task by ID");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching task by ID:", error);
			throw error;
		}
	}

	// Create Task
	async createTask(taskData) {
		try {
			const response = await fetch(`${this.apiUrl}/task/createTask`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(taskData),
				credentials: "include",
			});
			if (!response.ok) {
				const errorMessage = await response.text();
				console.error("Error response:", errorMessage);
				throw new Error("Error creating task");
			}
			return await response.json();
		} catch (error) {
			console.error("Error creating task:", error);
			throw error;
		}
	}

	// Edit Task
	async editTask(taskData) {
		try {
			const response = await fetch(`${this.apiUrl}/task/editTask`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(taskData),
				credentials: "include",
			});
			if (!response.ok) {
				throw new Error("Error editing task");
			}
			return await response.json();
		} catch (error) {
			console.error("Error editing task:", error);
			throw error;
		}
	}

	// Delete Task By ID
	async deleteTaskByID(taskId) {
		try {
			const response = await fetch(
				`${this.apiUrl}/task/delete/${taskId}`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					credentials: "include",
				}
			);
			if (!response.ok) {
				throw new Error("Error deleting task");
			}
			return await response.json();
		} catch (error) {
			console.error("Error deleting task:", error);
			throw error;
		}
	}
}
