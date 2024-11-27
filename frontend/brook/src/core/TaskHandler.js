export class TaskHandler {
	constructor(rootURL) {
		this.apiUrl = rootURL;
	}

	// Get All Tasks
	async getAllTasks() {
		try {
			const response = await fetch(`${this.apiUrl}/task/getAllTasks`);
			if (!response.ok) {
				throw new Error("Error fetching tasks");
			}
			return await response.json();
		} catch (error) {
			console.error("Error fetching tasks:", error);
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
			});
			if (!response.ok) {
				throw new Error("Error creating task");
			}
			return await response.json();
		} catch (error) {
			console.error("Error creating task:", error);
			throw error;
		}
	}

	// Edit Task By ID
	async editTask(taskData) {
		try {
			const response = await fetch(`${this.apiUrl}/task/editTask`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(taskData),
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
			const response = await fetch(`${this.apiUrl}/task/deleteTaskByID`, {
				method: "DELETE",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ taskID: taskId }),
			});
			if (!response.ok) {
				throw new Error("Error deleting task");
			}
			return await response.json();
		} catch (error) {
			console.error("Error deleting task:", error);
			throw error;
		}
	}

	// Add Subtask to Task
	async addSubtask(taskId, subtaskData) {
		try {
			const response = await fetch(`${this.apiUrl}/task/addSubtask`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					taskId,
					...subtaskData,
				}),
			});
			if (!response.ok) {
				throw new Error("Error adding subtask");
			}
			return await response.json();
		} catch (error) {
			console.error("Error adding subtask:", error);
			throw error;
		}
	}

	// Get Task By ID
	async getTaskByID(taskId) {
		try {
			const response = await fetch(`${this.apiUrl}/task/getTaskByID`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ taskId }),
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
}
