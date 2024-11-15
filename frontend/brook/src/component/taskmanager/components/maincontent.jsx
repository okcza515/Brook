import React, { useState, useEffect } from "react";
import { Input } from "../../reusable/Input";
import Button from "../../reusable/Button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../../reusable/Table";
import AddTask from "./addtask";
import ShowInfo from "./Showinfo"; // Import the ShowInfo component
import EditTask from "./editTask"; // Import the EditTask component

const MainContent = () => {
	const [tasks, setTasks] = useState([]);
	const [searchQuery, setSearchQuery] = useState("");
	const [showNewTaskForm, setShowNewTaskForm] = useState(false);
	const [selectedTask, setSelectedTask] = useState(null); //add state to get task
	const [taskToEdit, setTaskToEdit] = useState(null); // edit task

	console.log(tasks);
	// useEffect(() => {
	// 	fetch("http://127.0.0.1:5000/sampledata")
	// 		.then((response) => response.json())
	// 		.then((data) => setTasks(data))
	// 		.catch((error) => console.error("Error fetching tasks:", error));
	// }, []);

	useEffect(() => {
        fetch("http://127.0.0.1:5000/sampledata")
            .then((response) => response.json())
            .then((data) => {
                // เพิ่ม id ให้แต่ละ task เพื่อให้แต่ละแถวใน tasks มีตัวระบุที่ไม่ซ้ำกัน
                const tasksWithId = data.map((task, index) => ({
                    ...task,
                    id: index + 1, // กำหนด id โดยใช้ index + 1
                }));
                console.log("Tasks with IDs:", tasksWithId); // ตรวจสอบข้อมูลที่มี id
                setTasks(tasksWithId);
            })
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

	const handleTaskClick = (task) => {
		setSelectedTask(task); // storage choose task
	};

	const filteredTasks = filterTasks();

	const handleAlert = (taskName) => {
		alert(taskName);
	};

	const handleEditClick = (task) => {
        setTaskToEdit(task); // ตั้งค่าข้อมูลงานที่ต้องการแก้ไข
    };

    const handleEditTask = (updatedTask) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === updatedTask.id ? { ...task, ...updatedTask } : task
            )
        );
        setTaskToEdit(null); // ปิดฟอร์มหลังจากบันทึก
    };

	const handleDelete = (projectname) => {
        // Send DELETE request to Flask backend
        fetch(`http://127.0.0.1:5000/delete_task/${projectname}`, {
            method: 'DELETE',
        })
            .then(response => response.json())
            .then(data => {
                console.log(data.message);
                // Remove deleted task from the state
                setTasks(tasks.filter(task => task.name !== projectname));
            })
            .catch(error => {
                console.error('There was an error deleting the task!', error);
            });
    };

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

			{showNewTaskForm && (
				<AddTask
					onAddTask={handleAddTask}
					onClose={() => setShowNewTaskForm(false)}
				/>
			)}
			
			{taskToEdit && (
                <EditTask
                    task={taskToEdit} // ส่งงานที่ต้องการแก้ไข
                    onEditTask={handleEditTask} // ฟังก์ชันที่ใช้ในการบันทึกการเปลี่ยนแปลง
                    onClose={() => setTaskToEdit(null)} // ฟังก์ชันในการปิดฟอร์ม
                />
            )}

			{/* Add Name description use Name_Modal */}
			<ShowInfo isOpen={selectedTask !== null} onClose={() => setSelectedTask(null)}>
                {selectedTask && (
                    <div>
                        <h3>Task Details: {selectedTask.name}</h3>
                        <p><strong>Created At:</strong> {selectedTask.createdAt}</p>
                        <p><strong>Description:</strong> {selectedTask.description}</p>
                        <p><strong>Project ID:</strong> {selectedTask.projectID}</p>
                        <p><strong>Assigned To:</strong> {selectedTask.assignTo}</p>
                        <p><strong>DiagnosingCase ID:</strong> {selectedTask.diagnosingCaseID}</p>
                        <p><strong>Priority:</strong> {selectedTask.priority}</p>
                        <p><strong>Status:</strong> {selectedTask.status}</p>
                        <p><strong>Updated At:</strong> {selectedTask.updatedAt}</p>
                        <p><strong>Completed At:</strong> {selectedTask.completedAt}</p>
                    </div>
                )}
            </ShowInfo>

			{filteredTasks.length > 0 ? (
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Name</TableHead>
							<TableHead>Created At</TableHead>
							<TableHead>Description</TableHead>
							{/* <TableHead>Project ID</TableHead>
							<TableHead>Assigned To</TableHead>
							<TableHead>Diagnosing Case ID</TableHead> */}
							<TableHead>Update At</TableHead>
							{/* <TableHead>Priority</TableHead> */}
							<TableHead>Completed At</TableHead>
							<TableHead>Status</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{filteredTasks.map((task, index) => (
							<TableRow key={index}>
								<TableCell>
									<a href="#" className="task-link" onClick={(e) => {
											e.preventDefault(); // prevent refresh page
											handleTaskClick(task);
										}}
									>
										{task.name}
									</a>
								</TableCell>
								<TableCell>{task.createdAt}</TableCell>
								<TableCell>{task.description}</TableCell>
								{/* <TableCell>{task.projectID}</TableCell>
								<TableCell>{task.assignTo}</TableCell>
								<TableCell>{task.diagnosingCaseID}</TableCell> */}
								<TableCell>{task.updatedAt || "N/A"}</TableCell>
								{/* <TableCell>{task.priority}</TableCell> */}
								<TableCell>
									{task.completedAt || "N/A"}
								</TableCell>
								<TableCell>{task.status}</TableCell>
								<TableCell className="icon-display">
									<Button className="icon-size-edit"// add onclick
                                        onClick={() => handleEditClick(task)}> 
										<a href="#">
											<svg
												viewBox="0 0 24 24"
												fill="none"
												xmlns="http://www.w3.org/2000/svg"
												stroke="#ffffff"
											>
												<path
													d="M21.2799 6.40005L11.7399 15.94C10.7899 16.89 7.96987 17.33 7.33987 16.7C6.70987 16.07 7.13987 13.25 8.08987 12.3L17.6399 2.75002C17.8754 2.49308 18.1605 2.28654 18.4781 2.14284C18.7956 1.99914 19.139 1.92124 19.4875 1.9139C19.8359 1.90657 20.1823 1.96991 20.5056 2.10012C20.8289 2.23033 21.1225 2.42473 21.3686 2.67153C21.6147 2.91833 21.8083 3.21243 21.9376 3.53609C22.0669 3.85976 22.1294 4.20626 22.1211 4.55471C22.1128 4.90316 22.0339 5.24635 21.8894 5.5635C21.7448 5.88065 21.5375 6.16524 21.2799 6.40005V6.40005Z"
													stroke="#ffffff"
													stroke-width="1.5"
													stroke-linecap="round"
													stroke-linejoin="round"
												></path>
												<path
													d="M11 4H6C4.93913 4 3.92178 4.42142 3.17163 5.17157C2.42149 5.92172 2 6.93913 2 8V18C2 19.0609 2.42149 20.0783 3.17163 20.8284C3.92178 21.5786 4.93913 22 6 22H17C19.21 22 20 20.2 20 18V13"
													stroke="#ffffff"
													stroke-width="1.5"
													stroke-linecap="round"
													stroke-linejoin="round"
												></path>
											</svg>
										</a>
									</Button>

									<Button className="icon-size-delete" onClick={() => handleDelete(task.name)}>
										<a href="#">
											<svg
												viewBox="0 0 24 24"
												fill="none"
												xmlns="http://www.w3.org/2000/svg"
												stroke="#ffffff"
											>
												<path
													d="M10 12V17"
													stroke="#ffffff"
													stroke-width="2"
													stroke-linecap="round"
													stroke-linejoin="round"
												></path>
												<path
													d="M14 12V17"
													stroke="#ffffff"
													stroke-width="2"
													stroke-linecap="round"
													stroke-linejoin="round"
												></path>
												<path
													d="M4 7H20"
													stroke="#ffffff"
													stroke-width="2"
													stroke-linecap="round"
													stroke-linejoin="round"
												></path>
												<path
													d="M6 10V18C6 19.6569 7.34315 21 9 21H15C16.6569 21 18 19.6569 18 18V10"
													stroke="#ffffff"
													stroke-width="2"
													stroke-linecap="round"
													stroke-linejoin="round"
												></path>
												<path
													d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z"
													stroke="#ffffff"
													stroke-width="2"
													stroke-linecap="round"
													stroke-linejoin="round"
												></path>
											</svg>
										</a>
									</Button>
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
