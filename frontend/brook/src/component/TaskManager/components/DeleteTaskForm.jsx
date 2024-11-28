import React from "react";
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogFooter,
	DialogHeader,
} from "../../reusable/Dialog";
import Button from "../../reusable/Button";
import "../../../styles/DeleteTaskFrom.css";
import { useApplication } from "../../../ApplicationContext";
const DeleteTask = ({ isOpen, onClose, onConfirm, taskId }) => {
	const { application } = useApplication();
	const handleConfirmDelete = async () => {
		try {
			await application.taskHandler.deleteTaskByID(taskId);
			onConfirm(taskId);
			onClose();
		} catch (error) {
			console.error("Error deleting task:", error);
		}
	};

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Confirm Delete</DialogTitle>
				</DialogHeader>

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
