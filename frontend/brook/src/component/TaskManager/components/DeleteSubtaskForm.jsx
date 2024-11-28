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

const DeleteSubtask = ({ isOpen, onClose, onConfirm, subtaskId }) => {
	const { application } = useApplication();

	const handleConfirmDelete = async () => {
		try {
			// ลบ Subtask
			await application.taskHandler.deleteTaskByID(subtaskId);
			onConfirm(subtaskId); // อัพเดทข้อมูลเมื่อทำการลบเสร็จ
			onClose(); // ปิด dialog
		} catch (error) {
			console.error("Error deleting subtask:", error);
		}
	};

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Confirm Delete</DialogTitle>
				</DialogHeader>
				<p>Are you sure you want to delete this subtask?</p>{" "}
				{/* ปรับข้อความ */}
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

export default DeleteSubtask;
