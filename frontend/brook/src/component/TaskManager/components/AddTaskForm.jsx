import React, { useState } from "react";
import {
	Dialog,
	DialogTrigger,
	DialogContent,
	DialogTitle,
} from "../../reusable/Dialog";
import { Label } from "../../reusable/Label";
import { Input } from "../../reusable/Input";
import Button from "../../reusable/Button";
import Form from "../../reusable/Form";
import "../../../styles/AddTaskForm.css";

const API_BASE_URL = "http://127.0.0.1:5000/task";

const AddTask = ({ onTaskAdded }) => {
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

	// State to control modal visibility
	const [isOpen, setIsOpen] = useState(false); // Dialog visibility state

	const [taskData, setTaskData] = useState({
		taskName: "",
		priority: 1, // Default priority
		status: 1, // Default status
		description: "",
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setTaskData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			const response = await fetch(`${API_BASE_URL}/createTask`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(taskData), // Send simplified taskData
			});

			if (response.ok) {
				const result = await response.json();
				console.log("Task created successfully:", result);
				setTaskData({
					taskName: "",
					priority: 1,
					status: 1,
					description: "",
				});
				onTaskAdded(); // Reload task list
				setIsOpen(false); // Close the dialog after adding task
			} else {
				const error = await response.json();
				console.error("Error adding task:", error.message);
			}
		} catch (error) {
			console.error("Error adding task:", error);
		}
	};

	return (
		<Dialog open={isOpen} onOpenChange={setIsOpen}>
			<DialogTrigger asChild>
				<Button onClick={() => setIsOpen(true)}>Add Task</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogTitle>Add a New Task</DialogTitle>
				<Form onSubmit={handleSubmit} className="add-task-form">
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

					{/* Uncommented status section */}
					{/* 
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
					*/}

					{/* Uncommented description section */}
					{/* 
					<div className="form-group">
						<Label htmlFor="description">Description</Label>
						<Input
							id="description"
							name="description"
							value={taskData.description}
							onChange={handleChange}
						/>
					</div> 
					*/}

					<Button type="submit" className="add-task-button">
						Add Task
					</Button>
				</Form>
			</DialogContent>
		</Dialog>
	);
};

export default AddTask;
