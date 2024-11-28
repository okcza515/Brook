import React, { useState, useEffect } from "react";
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogFooter,
	DialogHeader,
} from "../../reusable/Dialog";
import Button from "../../reusable/Button";
import { Label } from "../../reusable/Label";
import { Input } from "../../reusable/Input";
import Form from "../../reusable/Form";
import "../../../styles/EditTaskForm.css";
import { useApplication } from "../../../ApplicationContext";
const EditTask = ({ isOpen, onClose, onConfirm, task }) => {
	const { application } = useApplication();
	const [taskData, setTaskData] = useState({
		id: "",
		taskName: "",
		description: "",
		status: 1,
		phaseId: 0,
		diagnosingCaseId: 0,
		priority: 1,
		assignTo: 0,
	});

	useEffect(() => {
		if (task) {
			setTaskData({
				id: task.id,
				taskName: task.taskName,
				description: task.description,
				priority: task.priority,
				status: task.status,
				phaseId: task.phaseId,
				diagnosingCaseId: task.diagnosingCaseId,
				assignTo: task.assignTo,
			});
		}
	}, [task]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setTaskData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		console.log("Payload to backend:", taskData);
		try {
			await application.taskHandler.editTask(taskData);
			onConfirm();
			onClose();
		} catch (error) {
			console.error("Error editing task:", error);
		}
	};

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Edit Task</DialogTitle>
				</DialogHeader>

				<Form onSubmit={handleSubmit} className="edit-task-form">
					<div className="form-group">
						<Label htmlFor="taskName">Task Name</Label>
						<Input
							id="taskName"
							name="taskName"
							value={taskData.taskName}
							onChange={handleChange}
							required
						/>
					</div>
					<div className="form-group">
						<Label htmlFor="priority">Priority</Label>
						<select
							id="priority"
							name="priority"
							value={taskData.priority}
							onChange={handleChange}
							className="select-input"
							required
						>
							<option value={1}>URGENT</option>
							<option value={2}>HIGH</option>
							<option value={3}>NORMAL</option>
							<option value={4}>LOW</option>
						</select>
					</div>

					<div className="form-group">
						<Label htmlFor="status">Status</Label>
						<select
							id="status"
							name="status"
							value={taskData.status}
							onChange={handleChange}
							className="select-input"
							required
						>
							<option value={1}>PENDING</option>
							<option value={2}>IN_PROGRESS</option>
							<option value={3}>FINISHED</option>
						</select>
					</div>
					<DialogFooter>
						<Button onClick={onClose} className="cancel-btn">
							Cancel
						</Button>
						<Button type="submit" className="save-btn">
							Save Changes
						</Button>
					</DialogFooter>
				</Form>
			</DialogContent>
		</Dialog>
	);
};

export default EditTask;
