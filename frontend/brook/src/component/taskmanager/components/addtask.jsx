// src/components/AddTask.js
import React, { useState } from "react";
import Button from "../../reusable/Button";
import Form from "../../reusable/Form";
import { Input } from "../../reusable/Input";

const AddTask = ({ onAddTask, onClose }) => {
	const [newTask, setNewTask] = useState({
		name: "",
		description: "",
		projectID: "",
		assignTo: "",
		diagnosingCaseID: "",
		priority: "",
		status: "",
		createdAt: "",
		completedAt: "",
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setNewTask((prevTask) => ({
			...prevTask,
			[name]: value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		onAddTask(newTask);
		onClose();
		setNewTask({
			name: "",
			description: "",
			projectID: "",
			assignTo: "",
			diagnosingCaseID: "",
			priority: "",
			status: "",
			createdAt: "",
			completedAt: "",
		});
	};

	return (
		<div className="modal-overlay">
			<div className="modal-content">
				<Button className="modal-close-button" onClick={onClose}>
					&times;
				</Button>
				<h2>Create New Task</h2>
				<Form onSubmit={handleSubmit}>
					<Input
						type="text"
						name="name"
						placeholder="Name"
						value={newTask.name}
						onChange={handleChange}
					/>
					<Input
						type="text"
						name="description"
						placeholder="Description"
						value={newTask.description}
						onChange={handleChange}
					/>
					<Input
						type="text"
						name="projectID"
						placeholder="Project ID"
						value={newTask.projectID}
						onChange={handleChange}
					/>
					<Input
						type="text"
						name="assignTo"
						placeholder="Assigned To"
						value={newTask.assignTo}
						onChange={handleChange}
					/>
					<Input
						type="text"
						name="diagnosingCaseID"
						placeholder="Diagnosing Case ID"
						value={newTask.diagnosingCaseID}
						onChange={handleChange}
					/>
					<Input
						type="text"
						name="priority"
						placeholder="Priority"
						value={newTask.priority}
						onChange={handleChange}
					/>
					<Input
						type="text"
						name="status"
						placeholder="Status"
						value={newTask.status}
						onChange={handleChange}
					/>
					<Input
						type="date"
						name="createdAt"
						value={newTask.createdAt}
						onChange={handleChange}
					/>
					<Input
						type="date"
						name="completedAt"
						value={newTask.completedAt}
						onChange={handleChange}
					/>
					<Button type="submit">Add Task</Button>
					<Button type="button" onClick={onClose}>
						Cancel
					</Button>
				</Form>
			</div>
		</div>
	);
};

export default AddTask;
