import React, { useState } from "react";
import {
	Dialog,
	DialogTrigger,
	DialogContent,
	DialogTitle,
	DialogHeader,
	DialogFooter,
} from "../../reusable/Dialog";
import { Label } from "../../reusable/Label";
import { Input } from "../../reusable/Input";
import Button from "../../reusable/Button";
import Form from "../../reusable/Form";
import { useApplication } from "../../../ApplicationContext";
import "../../../styles/AddSubTaskFrom.css";

const AddSubTaskForm = ({ parentTaskId, onSubTaskAdded }) => {
	const { application } = useApplication();
	const [isOpen, setIsOpen] = useState(false);
	const [subTaskData, setSubTaskData] = useState({
		taskName: "",
		description: "", // New field for description
		priority: 1, // Default to 1 (URGENT)
		status: 1, // Default to 1 (PENDING)
		diagnosingCaseId: 0,
		assignTo: 0,
		isSubTask: 1,
		parentTaskId: parentTaskId || null, // Ensure parentTaskId is valid
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setSubTaskData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			// Create the new task with the current subtask data
			console.log("Submitting Subtask Data:", subTaskData);
			await application.taskHandler.createTask(subTaskData);

			// Reset the form data after successful submission
			setSubTaskData({
				taskName: "",
				description: "", // Reset description
				priority: 1,
				status: 1,
				diagnosingCaseId: 0,
				assignTo: 0,
				isSubTask: 1,
				parentTaskId: parentTaskId || null, // Reset parentTaskId
			});

			// Notify parent component (e.g., to refresh task list or close modal)
			onSubTaskAdded();
			setIsOpen(false);
		} catch (error) {
			console.error("Error adding subtask:", error);
		}
	};

	const handleCancel = () => {
		// Close the dialog and reset the form
		setIsOpen(false);
		setSubTaskData({
			taskName: "",
			description: "",
			priority: 1,
			status: 1,
			diagnosingCaseId: 0,
			assignTo: 0,
			isSubTask: 1,
			parentTaskId: parentTaskId,
		});
	};

	return (
		<Dialog open={isOpen} onOpenChange={setIsOpen}>
			<DialogTrigger>
				<Button className="button-main">Add Subtask</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Add Subtask</DialogTitle>
				</DialogHeader>
				<Form onSubmit={handleSubmit}>
					<div className="form-group">
						<Label htmlFor="taskName">SubTask Name</Label>
						<Input
							id="taskName"
							name="taskName"
							value={subTaskData.taskName}
							onChange={handleChange}
							required
						/>
					</div>

					<div className="form-group">
						<Label htmlFor="description">Description</Label>
						<Input
							id="description"
							name="description"
							value={subTaskData.description}
							onChange={handleChange}
							rows={4}
						/>
					</div>

					<div className="form-group">
						<Label htmlFor="priority">Priority</Label>
						<select
							id="priority"
							name="priority"
							value={subTaskData.priority}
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

					<DialogFooter>
						<Button onClick={handleCancel} className="cancel-btn">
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

export default AddSubTaskForm;
