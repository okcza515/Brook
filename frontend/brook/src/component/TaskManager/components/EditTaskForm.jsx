import React, { useState, useEffect } from "react";
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogFooter,
} from "../../reusable/Dialog";
import Button from "../../reusable/Button";
import { Label } from "../../reusable/Label";
import { Input } from "../../reusable/Input";
import Form from "../../reusable/Form";
import "../../../styles/EditTaskForm.css";
import { env } from "../../../config/env";
const API_BASE_URL = "http://127.0.0.1:5000/task";

const EditTask = ({ isOpen, onClose, onConfirm, task }) => {
	// State for form fields
	const [taskData, setTaskData] = useState({
		id: "",
		taskname: "", // Ensure taskname is initialized
		description: "",
		priority: 1,
		status: 1,
	});

	// Task priority and status options
	const TaskPriority = {
		1: "URGENT",
		2: "HIGH",
		3: "NORMAL",
		4: "LOW",
	};

	const TaskStatus = {
		1: "PENDING",
		2: "IN_PROGRESS",
		3: "FINISHED",
	};

	// Synchronize state with the task prop when it changes
	useEffect(() => {
		if (task) {
			setTaskData({
				id: task.id,
				taskname: task.taskname, // Ensure taskname is being set
				description: task.description,
				priority: task.priority,
				status: task.status,
			});
		}
	}, [task]); // Depend on task prop to re-run when the task is updated

	// Handle form field changes
	const handleChange = (e) => {
		const { name, value } = e.target;
		setTaskData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	// Handle form submission
	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			const response = await fetch(`${API_BASE_URL}/editTask`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(taskData), // Send updated task data
			});

			if (response.ok) {
				const result = await response.json();
				console.log("Task edited successfully:", result);
				if (result.isSuccess) {
					onConfirm(); // Refresh the task list
					onClose(); // Close the modal
				} else {
					console.error(result.message);
				}
			} else {
				const error = await response.json();
				console.error("Error editing task:", error.message);
			}
		} catch (error) {
			console.error("Error editing task:", error);
		}
	};

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent>
				<DialogTitle>Edit Task</DialogTitle>
				<Form onSubmit={handleSubmit} className="edit-task-form">
					<div className="form-group">
						<Label htmlFor="taskname">Task Name</Label>
						<Input
							id="taskname"
							name="taskname" // Ensure name is taskname
							value={taskData.taskname} // Bind to taskData.taskname
							onChange={handleChange}
							required
						/>
					</div>
					<div className="form-group">
						<Label htmlFor="priority">Priority</Label>
						<select
							id="priority"
							name="priority"
							className="select-input"
							value={taskData.priority}
							onChange={handleChange}
							required
						>
							{Object.entries(TaskPriority).map(
								([value, label]) => (
									<option key={value} value={value}>
										{label}
									</option>
								)
							)}
						</select>
					</div>
					<div className="form-group">
						<Label htmlFor="status">Status</Label>
						<select
							id="status"
							name="status"
							className="select-input"
							value={taskData.status}
							onChange={handleChange}
							required
						>
							{Object.entries(TaskStatus).map(
								([value, label]) => (
									<option key={value} value={value}>
										{label}
									</option>
								)
							)}
						</select>
					</div>
					{/* <div className="form-group">
						<Label htmlFor="description">Description</Label>
						<Input
							id="description"
							name="description"
							value={taskData.description}
							onChange={handleChange}
						/>
					</div> */}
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
