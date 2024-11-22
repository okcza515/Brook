import React, { useState, useEffect } from "react";
import AddTask from "./components/AddTaskForm";
import EditTask from "./components/EditTaskForm";
import Button from "../reusable/Button";
import EditIcon from "./asset/Icon/EditIcon";
import DeleteIcon from "./asset/Icon/DeleteIcon";
import DeleteTask from "./components/DeleteTaskForm";
import "./asset/styles/TaskPage.css";
import { env } from "../../config/env";
const API_BASE_URL = "http://127.0.0.1:5000/task";

const TaskPage = () => {
	const TaskPriority = {
		1: { label: "URGENT", color: "#dc3545" },
		2: { label: "HIGH", color: "#fd7e14" },
		3: { label: "NORMAL", color: "#28a745" },
		4: { label: "LOW", color: "#6c757d" },
	};

	const TaskStatus = {
		1: { label: "PENDING", color: "#ffc107" },
		2: { label: "IN_PROGRESS", color: "#007bff" },
		3: { label: "FINISHED", color: "#17a2b8" },
	};

	const [tasks, setTasks] = useState([]);
	const [taskToEdit, setTaskToEdit] = useState(null); // State for editing a task
	const [taskToDelete, setTaskToDelete] = useState(null); // State for deleting a task

	const fetchTasks = async () => {
		try {
			const response = await fetch(`${API_BASE_URL}/getAllTasks`);
			const data = await response.json();
			setTasks(data);
		} catch (error) {
			console.error("Error fetching tasks:", error);
		}
	};

	useEffect(() => {
		fetchTasks();
	}, []);

	const handleTaskAdded = async () => {
		await fetchTasks();
	};

	const handleEditTask = (task) => {
		setTaskToEdit(task); // Open the edit modal with task data
	};

	const handleAddSubtask = (taskId) => {
		alert(`Add Subtask for Task ID: ${taskId}`);
	};

	return (
		<div className="task-page">
			<header className="header">
				<div className="header-left">
					<h1>Task Manager</h1>
					<p>
						<strong>Name:</strong> Phase
					</p>
				</div>
				<div className="header-right">
					<AddTask onTaskAdded={handleTaskAdded} />
				</div>
			</header>

			<div className="task-list">
				{tasks.map((task) => (
					<div className="task-item" key={task.id}>
						<div className="task-info">
							<div className="task-status-priority">
								<span
									className="task-icon"
									style={{
										backgroundColor:
											TaskPriority[task.priority]
												?.color || "#6c757d",
									}}
								>
									{TaskPriority[task.priority]?.label ||
										"UNKNOWN"}
								</span>
								<span
									className="task-icon"
									style={{
										backgroundColor:
											TaskStatus[task.status]?.color ||
											"#6c757d",
									}}
								>
									{TaskStatus[task.status]?.label ||
										"UNKNOWN"}
								</span>
							</div>
							<div className="task-name">
								<div className="display-name-icon">
									<h2>Task: {task.taskName} │</h2>
									<div className="task-icons">
										<EditIcon
											className="task-icon-action"
											onClick={() => handleEditTask(task)}
										/>
										<DeleteIcon
											className="task-icon-action"
											onClick={() =>
												setTaskToDelete(task.id)
											}
										/>
									</div>
								</div>
							</div>
						</div>
						<div className="task-actions">
							<Button onClick={() => handleAddSubtask(task.id)}>
								Add Subtask
							</Button>
						</div>
					</div>
				))}
			</div>

			{/* Edit Task Modal */}
			{taskToEdit && (
				<EditTask
					isOpen={!!taskToEdit}
					onClose={() => setTaskToEdit(null)}
					onConfirm={fetchTasks}
					task={taskToEdit}
				/>
			)}

			{/* Delete Task Modal */}
			<DeleteTask
				isOpen={!!taskToDelete}
				onClose={() => setTaskToDelete(null)}
				onConfirm={fetchTasks}
				taskId={taskToDelete}
			/>
		</div>
	);
};

export default TaskPage;
