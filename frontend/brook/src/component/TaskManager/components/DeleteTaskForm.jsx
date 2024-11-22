import React from "react";
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogFooter,
} from "../../reusable/Dialog";
import Button from "../../reusable/Button";
import "../../../styles/DeleteTaskFrom.css";
import { env } from "../../../config/env";
const API_BASE_URL = "http://127.0.0.1:5000/task";

const deleteTaskById = async (taskId) => {
	try {
		const response = await fetch(`${API_BASE_URL}/deleteTaskByID`, {
			method: "DELETE",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ taskID: taskId }),
		});

		if (!response.ok) {
			const error = await response.json();
			throw new Error(error.message || "Failed to delete task");
		}

		console.log(`Task with ID ${taskId} deleted successfully.`);
		return true;
	} catch (error) {
		console.error("Error deleting task:", error);
		return false;
	}
};

const DeleteTask = ({ isOpen, onClose, onConfirm, taskId }) => {
	const handleConfirmDelete = async () => {
		const success = await deleteTaskById(taskId);
		if (success) {
			onConfirm(taskId); // Trigger the callback to refresh the task list
		}
		onClose(); // Close the modal
	};

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent>
				<DialogTitle>Confirm Delete</DialogTitle>
				<p>Are you sure you want to delete this task?</p>
				<DialogFooter>
					<Button onClick={onClose} className="cancel-btn">
						Cancel
					</Button>
					<Button
						onClick={handleConfirmDelete}
						className="delete-btn"
					>
						Delete
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export default DeleteTask;
