import React, { useState } from "react";
import Subtask from "./Subtask";
import "../asset/styles/Task.css";
import Button from "../../reusable/Button";
import { Input } from "../../reusable/Input";
import {
	Dialog,
	DialogTrigger,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
	DialogClose,
} from "../../reusable/Dialog";

import EditIcon from "../asset/Icon/EditIcon";
import DeleteIcon from "../asset/Icon/DeleteIcon";

const Task = ({ task, taskIndex, tasks, setTasks }) => {
	const [dialogAddOpen, setDialogAddOpen] = useState(false);
	const [dialogEditOpen, setDialogEditOpen] = useState(false);
	const [dialogDeleteOpen, setDialogDeleteOpen] = useState(false);
	const [dialogInput, setDialogInput] = useState(""); // Input for subtask title
	const [editTitle, setEditTitle] = useState(task.title); // Input for editing task title

	// Add Subtask
	const addSubtask = () => {
		if (dialogInput.trim()) {
			const updatedTasks = [...tasks];
			updatedTasks[taskIndex].subtasks.push({
				title: dialogInput,
				lists: [],
			});
			setTasks(updatedTasks);
			setDialogInput("");
			setDialogAddOpen(false);
		}
	};

	// Edit Task Title
	const updateTaskTitle = () => {
		if (editTitle.trim()) {
			const updatedTasks = [...tasks];
			updatedTasks[taskIndex].title = editTitle.trim();
			setTasks(updatedTasks);
			setDialogEditOpen(false);
		}
	};

	// Delete Task
	const deleteTask = () => {
		const updatedTasks = tasks.filter((_, index) => index !== taskIndex);
		setTasks(updatedTasks);
		setDialogDeleteOpen(false);
	};

	return (
		<div className="task-container">
			<div className="task-header">
				<div className="task-title-group">
					<h3 className="task-title">{task.title}</h3>
					<div className="task-icons">
						{/* Edit Icon */}
						<EditIcon
							className="task-icon"
							onClick={() => setDialogEditOpen(true)}
						/>
						{/* Delete Icon */}
						<DeleteIcon
							className="task-icon"
							onClick={() => setDialogDeleteOpen(true)}
						/>
					</div>
				</div>
				{/* Dialog for Adding Subtask */}
				<Dialog open={dialogAddOpen} onOpenChange={setDialogAddOpen}>
					<DialogTrigger asChild>
						<Button className="task-button">Add Subtask</Button>
					</DialogTrigger>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Add New Subtask</DialogTitle>
						</DialogHeader>
						<div className="dialog-body">
							<Input
								type="text"
								placeholder="Enter subtask title"
								value={dialogInput}
								onChange={(e) => setDialogInput(e.target.value)}
								className="dialog-input"
							/>
						</div>
						<DialogFooter>
							<Button className="dialog-button-cancel ">
								Cancel
							</Button>
							<DialogClose asChild>
								<Button
									onClick={addSubtask}
									className="dialog-button"
								>
									Save
								</Button>
							</DialogClose>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>

			{/* Dialog for Editing Task Title */}
			<Dialog open={dialogEditOpen} onOpenChange={setDialogEditOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Edit Task</DialogTitle>
					</DialogHeader>
					<div className="dialog-body">
						<Input
							type="text"
							value={editTitle}
							onChange={(e) => setEditTitle(e.target.value)}
							placeholder="Edit task title"
							className="dialog-input"
						/>
					</div>
					<DialogFooter>
						<Button
							onClick={() => setDialogEditOpen(false)}
							className="dialog-button-cancel "
						>
							Cancel
						</Button>
						<DialogClose asChild>
							<Button
								onClick={updateTaskTitle}
								className="dialog-button"
							>
								Save
							</Button>
						</DialogClose>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			{/* Dialog for Deleting Task */}
			<Dialog open={dialogDeleteOpen} onOpenChange={setDialogDeleteOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Delete Task</DialogTitle>
					</DialogHeader>
					<div className="dialog-body">
						<p>Are you sure you want to delete "{task.title}"?</p>
					</div>
					<DialogFooter>
						<Button
							onClick={() => setDialogDeleteOpen(false)}
							className="dialog-button-cancel"
						>
							Cancel
						</Button>
						<DialogClose asChild>
							<Button
								onClick={deleteTask}
								className="dialog-button"
							>
								Delete
							</Button>
						</DialogClose>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			{/* Render Subtasks */}
			{task.subtasks.map((subtask, subtaskIndex) => (
				<Subtask
					key={subtaskIndex}
					subtask={subtask}
					subtaskIndex={subtaskIndex}
					taskIndex={taskIndex}
					tasks={tasks}
					setTasks={setTasks}
				/>
			))}
		</div>
	);
};

export default Task;
