import React, { useState, useEffect } from "react";
import { Input } from "../reusable/Input";
import Button from "../reusable/Button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../reusable/Table";
// import AddTask from "./addtask";

const MainContent = () => {
	const [tasks, setTasks] = useState([]);
	const [searchQuery, setSearchQuery] = useState("");
	const [showNewTaskForm, setShowNewTaskForm] = useState(false);
	console.log(tasks);
	useEffect(() => {
		fetch("http://127.0.0.1:5000/getAllTask")
			.then((response) => response.json())
			.then((data) => setTasks(data))
			.catch((error) => console.error("Error fetching tasks:", error));
	}, []);

	const handleSearchChange = (event) => {
		setSearchQuery(event.target.value);
	};

	const filterTasks = () => {
		return tasks.filter((task) =>
			task.name.toLowerCase().includes(searchQuery.toLowerCase())
		);
	};

	const handleAddTask = (task) => {
		setTasks((prevTasks) => [...prevTasks, task]);
	};

	const filteredTasks = filterTasks();

	return (
		<main className="main-content">
			<div className="search-bar">
				<div className="search-container">
					<Input
						type="text"
						placeholder="Search by name"
						className="search-input"
						value={searchQuery}
						onChange={handleSearchChange}
					/>
					<Button className="search-button">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="1.2em"
							height="1.2em"
							viewBox="0 0 24 24"
						>
							<path
								fill="none"
								stroke="currentColor"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0m18 11l-6-6"
							/>
						</svg>
					</Button>
				</div>
				<Button
					className="new-task-button"
					onClick={() => setShowNewTaskForm(true)}
				>
					New Task
				</Button>
			</div>

			{/* {showNewTaskForm && (
				<AddTask
					onAddTask={handleAddTask}
					onClose={() => setShowNewTaskForm(false)}
				/>
			)} */}

			{filteredTasks.length > 0 ? (
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Name</TableHead>
							<TableHead>Description</TableHead>
							<TableHead>Project ID</TableHead>
							<TableHead>Assigned To</TableHead>
							<TableHead>Diagnosing Case ID</TableHead>
							<TableHead>Priority</TableHead>
							<TableHead>Status</TableHead>
							<TableHead>Created At</TableHead>
							<TableHead>Completed At</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{filteredTasks.map((task, index) => (
							<TableRow key={index}>
								<TableCell>
									<a href="#" className="task-link">
										{task.name}
									</a>
								</TableCell>
								<TableCell>{task.description}</TableCell>
								<TableCell>{task.projectID}</TableCell>
								<TableCell>{task.assignTo}</TableCell>
								<TableCell>{task.diagnosingCaseID}</TableCell>
								<TableCell>{task.priority}</TableCell>
								<TableCell>{task.status}</TableCell>
								<TableCell>{task.createdAt}</TableCell>
								<TableCell>
									{task.completedAt || "N/A"}
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			) : (
				<div className="no-tasks">No Tasks</div>
			)}
		</main>
	);
};

export default MainContent;