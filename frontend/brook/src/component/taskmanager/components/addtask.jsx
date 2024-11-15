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
		updatedAt: "",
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
			updatedAt: "",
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
					<label className="form-label">
						Name
						<Input
							type="text"
							name="name"
							placeholder="Name"
							value={newTask.name}
							onChange={handleChange}
							className="form-input"
						/>
					</label>
					<label className="form-label">
						Description
						<Input
							type="text"
							name="description"
							placeholder="Description"
							value={newTask.description}
							onChange={handleChange}
							className="form-input"
						/>
					</label>
					<label className="form-label">
						Project ID
						<Input
							type="text"
							name="projectID"
							placeholder="Project ID"
							value={newTask.projectID}
							onChange={handleChange}
							className="form-input"
						/>
					</label>
					<label className="form-label">
						Assigned To
						<Input
							type="text"
							name="assignTo"
							placeholder="Assigned To"
							value={newTask.assignTo}
							onChange={handleChange}
							className="form-input"
						/>
					</label>
					<label className="form-label">
						Diagnosing Case ID
						<Input
							type="text"
							name="diagnosingCaseID"
							placeholder="Diagnosing Case ID"
							value={newTask.diagnosingCaseID}
							onChange={handleChange}
							className="form-input"
						/>
					</label>
					<label className="form-label">
						Priority
						<Input
							type="text"
							name="priority"
							placeholder="Priority"
							value={newTask.priority}
							onChange={handleChange}
							className="form-input"
						/>
					</label>
					<label className="form-label">
						Status
						<Input
							type="text"
							name="status"
							placeholder="Status"
							value={newTask.status}
							onChange={handleChange}
							className="form-input"
						/>
					</label>
					<label className="form-label">
						Created At
						<Input
							type="date"
							name="createdAt"
							value={newTask.createdAt}
							onChange={handleChange}
							className="form-input"
						/>
					</label>
					<label className="form-label">
						Updated At
						<Input
							type="date"
							name="updatedAt"
							value={newTask.updatedAt}
							onChange={handleChange}
							className="form-input"
						/>
					</label>
					<label className="form-label">
						Completed At
						<Input
							type="date"
							name="completedAt"
							value={newTask.completedAt}
							onChange={handleChange}
							className="form-input"
						/>
					</label>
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
