import React, { useState } from "react";
import {
	Dialog,
	DialogTrigger,
	DialogContent,
	DialogTitle,
	DialogHeader,
} from "../../reusable/Dialog";
import { Label } from "../../reusable/Label";
import { Input } from "../../reusable/Input";
import Button from "../../reusable/Button";
import Form from "../../reusable/Form";
import "../../../styles/AddTaskForm.css";
import { useApplication } from "../../../ApplicationContext";

const AddTask = ({ onTaskAdded }) => {
	const { application } = useApplication();
	const [isOpen, setIsOpen] = useState(false);
	const [taskData, setTaskData] = useState({
		taskName: "",
		description: "",
		priority: 1,
		diagnosingCaseId: 0,
		assignTo: 0,
		status: 1,
		isSubTask: 0,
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
			await application.taskHandler.createTask(taskData);
			setTaskData({
				taskName: "",
				description: "",
				priority: 1,
				diagnosingCaseId: 0,
				assignTo: 0,
				status: 1,
				isSubTask: 0,
			});
			onTaskAdded();
			setIsOpen(false);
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
				<DialogHeader>
					<DialogTitle>Add a New Task</DialogTitle>
				</DialogHeader>
				<Form onSubmit={handleSubmit}>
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

					<Button type="submit" className="add-task-button">
						Add Task
					</Button>
				</Form>
			</DialogContent>
		</Dialog>
	);
};

export default AddTask;
