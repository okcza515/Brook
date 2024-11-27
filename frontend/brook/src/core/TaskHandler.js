export class TaskHandler {
	constructor(rootURL) {
		this.apiUrl = rootURL;
	}

	// Get All Tasks
	async getAllTasks() {
		try {
			const response = await fetch(
				`http://127.0.0.1:5000/task/getAllTasks`,
				{
					method: "GET",
					headers: {
						"Content-Type": "application/json",
					},
				}
			);
			// console.log(response);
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

	// Create Task
	async createTask(taskData) {
		try {
			const response = await fetch(
				`http://127.0.0.1:5000/task/createTask`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify(taskData),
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

			return await response.json();
		} catch (error) {
			console.error("Error creating task:", error);
			throw error; // Re-throw error to propagate
		}
	}

	// Edit Task By ID
	async editTask(taskData) {
		try {
			const response = await fetch(
				`http://127.0.0.1:5000/task/editTask`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify(taskData),
				}
			);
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
				`http://127.0.0.1:5000/task/delete/${taskId}`,
				{
					method: "DELETE",
					headers: {
						"Content-Type": "application/json",
					},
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
