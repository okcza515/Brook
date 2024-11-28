import React, { useState, useEffect } from "react";
import AddTask from "../component/TaskManager/components/AddTaskForm";
import EditTask from "../component/TaskManager/components/EditTaskForm";
import DeleteTask from "../component/TaskManager/components/DeleteTaskForm";
import AddSubTask from "../component/TaskManager/components/AddSubtaskFrom";
import EditSubtask from "../component/TaskManager/components/EditSubtaskForm";
import DeleteSubtask from "../component/TaskManager/components/DeleteSubtaskForm";
import Button from "../component/reusable/Button";
import { Input } from "../component/reusable/Input";
import EditIcon from "../component/TaskManager/asset/Icon/EditIcon";
import DeleteIcon from "../component/TaskManager/asset/Icon/DeleteIcon";
import "../../src/styles/TaskPage.css";
import { useApplication } from "../ApplicationContext";

const TaskPage = () => {
	const { application } = useApplication();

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
	const [subTaskToEdit, setSubTaskToEdit] = useState(null);
	const [subTaskToDelete, setSubTaskToDelete] = useState(null); // state สำหรับการลบ subtask
	const [error, setError] = useState(null);

	// Fetch tasks and subtasks
	const fetchTasks = async () => {
		try {
			const data = await application.taskHandler.getAllTasks();
			setError(null);

			const parentTasks = data.filter((task) => task.isSubTask === 0);
			const subtasks = data.filter((task) => task.isSubTask === 1);

			const tasksWithSubtasks = parentTasks.map((task) => {
				const taskSubtasks = subtasks.filter(
					(subtask) => subtask.parentTaskId === task.id
				);
				return {
					...task,
					subTasks: taskSubtasks,
				};
			});

			setTasks(tasksWithSubtasks);
		} catch (error) {
			setError("Failed to load tasks. Please try again later.");
			setTasks([]);
		}
	};

	useEffect(() => {
		fetchTasks();
	}, []);

	const handleTaskAdded = async () => {
		await fetchTasks();
	};

	const handleEditTask = (task) => {
		setTaskToEdit(task);
	};

	const handleDeleteTask = (taskId) => {
		setTaskToDelete(taskId);
	};

	const handleEditSubtask = (subtask) => {
		setSubTaskToEdit(subtask);
	};

	const handleDeleteSubtask = (subtaskId) => {
		setSubTaskToDelete(subtaskId); // เปิด modal สำหรับลบ subtask
	};

	return (
		<div className="task-page">
			<h1>Task Manager</h1>
			<header className="header">
				<div className="header-left">
					<h1>
						Name Phase: {tasks[0]?.projectID || "not name phase"}
					</h1>
				</div>
				<div className="header-right">
					<AddTask onTaskAdded={handleTaskAdded} />
				</div>
			</header>

			{error && <p className="error-message">{error}</p>}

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
								<div className="display-task">
									<div className="task-name">
										<h2>{task.taskName}</h2>
										<div className="task-icons">
											<EditIcon
												className="task-icon-action"
												onClick={() =>
													handleEditTask(task)
												}
											/>
											<DeleteIcon
												className="task-icon-action"
												onClick={() =>
													handleDeleteTask(task.id)
												}
											/>
										</div>
										<div className="task-actions">
											<AddSubTask
												parentTaskId={task.id}
												onSubTaskAdded={fetchTasks}
											/>
										</div>
									</div>
								</div>
							</div>

							{task.subTasks?.length > 0 && (
								<div className="subtasks">
									<div className="subtask-list">
										{task.subTasks.map((subtask) => (
											<div
												className="subtask-item"
												key={subtask.id}
											>
												<div className="subtask-info">
													<div className="subtask-status-priority">
														<span
															className="task-icon"
															style={{
																backgroundColor:
																	TaskPriority[
																		subtask
																			.priority
																	]?.color ||
																	"#6c757d",
															}}
														>
															{TaskPriority[
																subtask.priority
															]?.label ||
																"UNKNOWN"}
														</span>
													</div>
													<div className="subtask-name">
														<h4>
															{subtask.taskName}
														</h4>
														<div className="subtask-icons">
															<EditIcon
																className="task-icon-action"
																onClick={() =>
																	handleEditSubtask(
																		subtask
																	)
																}
															/>
															<DeleteIcon
																className="task-icon-action"
																onClick={() =>
																	handleDeleteSubtask(
																		subtask.id
																	)
																}
															/>
														</div>
													</div>

													<div className="subtask-description">
														<Input
															type="checkbox"
															className="checkbox"
														/>
														<span>
															{
																subtask.description
															}
														</span>
													</div>
												</div>
											</div>
										))}
									</div>
								</div>
							)}
						</div>
					))
				) : (
					<p>No tasks available</p>
				)}
			</div>

			{taskToEdit && (
				<EditTask
					application={application}
					isOpen={!!taskToEdit}
					onClose={() => setTaskToEdit(null)}
					onConfirm={fetchTasks}
					task={taskToEdit}
				/>
			)}

			{taskToDelete && (
				<DeleteTask
					application={application}
					isOpen={!!taskToDelete}
					onClose={() => setTaskToDelete(null)}
					onConfirm={fetchTasks}
					taskId={taskToDelete}
				/>
			)}

			{subTaskToEdit && (
				<EditSubtask
					application={application}
					isOpen={!!subTaskToEdit}
					onClose={() => setSubTaskToEdit(null)}
					onConfirm={fetchTasks}
					task={subTaskToEdit}
				/>
			)}

			{subTaskToDelete && (
				<DeleteSubtask
					isOpen={!!subTaskToDelete}
					onClose={() => setSubTaskToDelete(null)}
					onConfirm={fetchTasks}
					subtaskId={subTaskToDelete} // ส่ง subtaskId ไปยัง DeleteSubtask
				/>
			)}
		</div>
	);
};

export default TaskPage;
