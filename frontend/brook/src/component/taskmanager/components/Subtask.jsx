import React, { useState } from "react";
import List from "./List";
import "../asset/styles/Subtask.css";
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

const Subtask = ({ subtask, subtaskIndex, taskIndex, tasks, setTasks }) => {
	const [dialogOpen, setDialogOpen] = useState(false);
	const [dialogInput, setDialogInput] = useState("");

	const addListToSubtask = () => {
		if (dialogInput.trim()) {
			const updatedTasks = [...tasks];
			updatedTasks[taskIndex].subtasks[subtaskIndex].lists.push({
				title: dialogInput,
				completed: false,
				detail: `Detail for ${dialogInput}`, // Corrected template literal
				showDetail: false,
			});
			setTasks(updatedTasks);
			setDialogInput("");
			setDialogOpen(false);
		}
	};

	return (
		<div className="subtask-container">
			<div className="subtask-header">
				<h4 className="subtask-title">{subtask.title}</h4>
				<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
					<DialogTrigger asChild>
						<Button className="subtask-button">Add List</Button>
					</DialogTrigger>

					<DialogContent>
						<DialogHeader>
							<DialogTitle>Add New List</DialogTitle>
						</DialogHeader>
						<div className="dialog-body">
							<Input
								type="text"
								placeholder="Enter list title"
								value={dialogInput}
								onChange={(e) => setDialogInput(e.target.value)}
								className="dialog-input"
							/>
						</div>
						<DialogFooter>
							<Button
								onClick={addListToSubtask}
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

			{/* Render Lists */}
			{subtask.lists.length > 0 &&
				subtask.lists.map((list, listIndex) => (
					<List
						key={listIndex}
						list={list}
						listIndex={listIndex}
						subtaskIndex={subtaskIndex}
						taskIndex={taskIndex}
						tasks={tasks}
						setTasks={setTasks}
					/>
				))}
		</div>
	);
};

export default Subtask;
