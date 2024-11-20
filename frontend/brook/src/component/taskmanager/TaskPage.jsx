import React, { useState, useEffect } from "react";
import Task from "./components/Task";
import "./asset/styles/TaskPage.css";
import Button from "../reusable/Button";
import {
	Dialog,
	DialogTrigger,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
	DialogClose,
} from "../reusable/Dialog";
import { Input } from "../reusable/Input";

const TaskPage = () => {
	const [tasks, setTasks] = useState([]); // State for tasks
	const [dialogOpen, setDialogOpen] = useState(false); // State for dialog
	const [dialogInput, setDialogInput] = useState(""); // Input for new task title
	const [name, setName] = useState(""); // State for phase name (or name of the task section)

	// Fetch tasks and name from mock API
	useEffect(() => {
		fetch("http://localhost:4000/tasks") // Use the URL of your mock API or real backend
			.then((response) => response.json())
			.then((data) => {
				setTasks(data); // Update tasks state with fetched data
				if (data && data.length > 0) {
					setName(data[0].name); // Set the name of the first task (or modify as needed)
				}
			})
			.catch((error) => console.log("Error fetching data:", error));
	}, []);

	const addTask = () => {
		if (dialogInput.trim()) {
			const newTask = {
				title: dialogInput,
				subtasks: [],
			};
			setTasks([...tasks, newTask]); // Add new task to the tasks array
			setDialogInput(""); // Clear input
			setDialogOpen(false); // Close the dialog
		}
	};

	return (
		<div className="task-page-container">
			{/* Header Section */}
			<h1 className="task-page-title">Task Manager</h1>
			<div className="task-page-subheader">
				<span className="task-page-name">Name: {name}</span>{" "}
				{/* Display Name */}
				<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
					<DialogTrigger asChild>
						<Button className="task-button">Add Task</Button>
					</DialogTrigger>

					<DialogContent>
						<DialogHeader>
							<DialogTitle>Add New Task</DialogTitle>
						</DialogHeader>
						<div className="dialog-body">
							<Input
								type="text"
								placeholder="Enter task title"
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
									onClick={addTask}
									className="dialog-button"
								>
									Save
								</Button>
							</DialogClose>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>

			{/* Render Tasks */}
			<div>
				{tasks.map((task, index) => (
					<Task
						key={index}
						task={task}
						taskIndex={index}
						tasks={tasks}
						setTasks={setTasks}
					/>
				))}
			</div>
		</div>
	);
};

export default TaskPage;
