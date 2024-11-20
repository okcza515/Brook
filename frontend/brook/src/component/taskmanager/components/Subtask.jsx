import React, { useState } from "react";
import List from "./List";
import "../asset/styles/Subtask.css";
import Button from "../../reusable/Button";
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
	const [dialogOpen, setDialogOpen] = useState(false); // State for dialog
	const [dialogInput, setDialogInput] = useState(""); // Input for list title
	const [dialogDetail, setDialogDetail] = useState(""); // Input for list detail

	const addListToSubtask = () => {
		if (dialogInput.trim()) {
			const updatedTasks = [...tasks];
			updatedTasks[taskIndex].subtasks[subtaskIndex].lists.push({
				title: dialogInput,
				detail: dialogDetail, // Add detail to the new list
				completed: false,
				showDetail: false,
			});
			setTasks(updatedTasks);
			setDialogInput("");
			setDialogDetail("");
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
							<input
								type="text"
								placeholder="Enter list title"
								value={dialogInput}
								onChange={(e) => setDialogInput(e.target.value)}
								className="dialog-input"
							/>
							<textarea
								placeholder="Enter list detail"
								value={dialogDetail}
								onChange={(e) =>
									setDialogDetail(e.target.value)
								}
								className="dialog-input"
								rows="4"
							/>
						</div>
						<DialogFooter>
							<Button className="dialog-button-cancel ">
								Cancel
							</Button>
							<DialogClose asChild>
								<Button
									onClick={addListToSubtask}
									className="dialog-button"
								>
									Save
								</Button>
							</DialogClose>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>

			{/* Render Lists */}
			{subtask.lists.map((list, listIndex) => (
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
