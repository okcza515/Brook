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

const Task = ({ task, taskIndex, tasks, setTasks }) => {
	const [dialogOpen, setDialogOpen] = useState(false); // State for dialog
	const [dialogInput, setDialogInput] = useState(""); // Input for subtask title

	const addSubtask = () => {
		if (dialogInput.trim()) {
			const updatedTasks = [...tasks];
			updatedTasks[taskIndex].subtasks.push({
				title: dialogInput,
				lists: [],
			});
			setTasks(updatedTasks);
			setDialogInput("");
			setDialogOpen(false);
		}
	};

	return (
		<div className="task-container">
			<div className="task-header">
				<h3 className="task-title">{task.title}</h3>
				<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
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
							<Button
								onClick={addSubtask}
								className="dialog-button"
							>
								Save
							</Button>
							<DialogClose asChild>
								<Button className="dialog-button dialog-close">
									Cancel
								</Button>
							</DialogClose>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>

			{/* Render Subtasks */}
			{task.subtasks.length > 0 &&
				task.subtasks.map((subtask, subtaskIndex) => (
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
