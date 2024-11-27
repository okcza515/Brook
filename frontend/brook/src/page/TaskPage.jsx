import React, { useState, useEffect } from "react";
import AddTask from "../component/TaskManager/components/AddTaskForm";
import EditTask from "../component/TaskManager/components/EditTaskForm";
import Button from "../component/reusable/Button";
import EditIcon from "../component/TaskManager/asset/Icon/EditIcon";
import DeleteIcon from "../component/TaskManager/asset/Icon/DeleteIcon";
import DeleteTask from "../component/TaskManager/components/DeleteTaskForm";
import "../../src/styles/TaskPage.css";
import { useApplication } from "../ApplicationContext";

const TaskPage = () => {
	const application = useApplication();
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
	const [taskToEdit, setTaskToEdit] = useState(null);
	const [taskToDelete, setTaskToDelete] = useState(null);

	const fetchTasks = async () => {
		try {
			const data = await application.taskHandler.getAllTasks();
			console.log(data); // Log the data to check the response
			setTasks(data || []); // Default to an empty array if no data
		} catch (error) {
			console.error("Error fetching tasks:", error);
			setTasks([]); // Set tasks to an empty array in case of error
		}
	};

	useEffect(() => {
		fetchTasks();
	}, []);

	const handleTaskAdded = async () => {
		await fetchTasks();
	};

	const handleEditTask = (task) => {
		setTaskToEdit(task); // Set task to edit and open modal
	};

	const handleDeleteTask = (taskId) => {
		setTaskToDelete(taskId); // Set task to delete and open modal
	};

	const handleAddSubtask = (taskId) => {
		alert(`Add Subtask for Task ID: ${taskId}`);
	};

	return (
		<div className="task-page">
			<header className="header">
				<div className="header-left">
					<h1>Task Manager</h1>
				</div>
				<div className="header-right">
					<AddTask
						application={application}
						onTaskAdded={handleTaskAdded}
					/>
				</div>
			</header>

			<div className="task-list">
				{tasks.length > 0 ? (
					tasks.map((task) => (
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
												TaskStatus[task.status]
													?.color || "#6c757d",
										}}
									>
										{TaskStatus[task.status]?.label ||
											"UNKNOWN"}
									</span>
								</div>
								<div className="task-name">
									<h2>{task.taskName}</h2>
									<div className="task-icons">
										<EditIcon
											className="task-icon-action"
											onClick={() => handleEditTask(task)}
										/>
										<DeleteIcon
											className="task-icon-action"
											onClick={() =>
												handleDeleteTask(task.id)
											}
										/>
									</div>
								</div>
							</div>
							<div className="task-actions">
								<Button
									onClick={() => handleAddSubtask(task.id)}
								>
									Add Subtask
								</Button>
							</div>
						</div>
					))
				) : (
					<p>No tasks available</p> // Display message if no tasks
				)}
			</div>

			{/* Edit Task Modal */}
			{taskToEdit && (
				<EditTask
					application={application}
					isOpen={!!taskToEdit}
					onClose={() => setTaskToEdit(null)}
					onConfirm={fetchTasks}
					task={taskToEdit}
				/>
			)}

			{/* Delete Task Modal */}
			<DeleteTask
				application={application}
				isOpen={!!taskToDelete}
				onClose={() => setTaskToDelete(null)}
				onConfirm={fetchTasks}
				taskId={taskToDelete}
			/>
		</div>
	);
};

export default TaskPage;
