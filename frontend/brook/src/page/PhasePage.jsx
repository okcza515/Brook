import React, { useState, useEffect } from "react";
import Phase from "../component/Phase/Phase";
import "../styles/PhasePage.css";
import Button from "../component/reusable/Button";

// \\wsl.localhost\Ubuntu\home\kalamapraw\Brook\frontend\brook\src\styles
import {
	Dialog,
	DialogTrigger,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
	DialogClose,
} from "../component/reusable/Dialog";
import { Input } from "../component/reusable/Input";
import { env } from "../config/env";
import { useApplication } from "../ApplicationContext";

const PhasePage = ({ caseDetails }) => {
	console.log({caseDetails})
	const { application } = useApplication();
	const [phases, setPhases] = useState([]);
	const [dialogOpen, setDialogOpen] = useState(false);
	const [dialogInput, setDialogInput] = useState("");
	const [error, setError] = useState(""); // State for validation error message

	useEffect(() => {
		// ฟังก์ชัน fetch ข้อมูลจาก API
		const fetchPhases = async () => {
		  try {
			// const response = await fetch(`${env.REACT_APP_API_PATH}/phase/getAllPhase`);
			// const data = await response.json();

			// const response = await fetch(`http://127.0.0.1:5000/phase/getAllPhase`);
			console.log("before fetch")
			const data = await application.phaseHandler.getAllPhase();
			console.log("data from PhaesPage", data)

			// แปลงข้อมูลจาก API ให้ตรงกับข้อมูลที่ต้องการ
			const formattedPhases = data.map(phase => ({
			  id: phase.id,
			  title: phase.phaseName,
			  status: phase.status === 1 ? "In Progress" : "Done", // แปลงสถานะ
			  tasks: phase.task,
			}));
			setPhases(formattedPhases);
		  } catch (error) {
			console.error('Error fetching data:', error);
		  }
		};
	
		fetchPhases();
	}, []); // เรียกใช้เฉพาะครั้งแรก

	// add phase 
	const addPhase = async () => {
		if (dialogInput.trim()) {
			const newPhase = {
				phaseName: dialogInput,
			};
	
			try {
				const response = await fetch(`${env.REACT_APP_API_PATH}/phase/createPhase`, {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify(newPhase),
				});
	
				const result = await response.json();
	
				if (result.isSuccess) {
					setPhases((prev) => [
						...prev,
						{ id: phases.length + 1, title: dialogInput, status: "In Progress", tasks: [] },
					]);
					setDialogInput(""); // Clear the input
					setError(""); // Reset the error state
					setDialogOpen(false); // Close the dialog
				} else {
					console.error("Failed to create phase:", result.message);
					setError(result.message || "Failed to create the phase.");
					setTimeout(() => setError(""), 3000); // Clear the error after 3 seconds
				}
			} catch (error) {
				console.error("Error creating phase:", error);
				setError("An error occurred while creating the phase. Please try again.");
				setTimeout(() => setError(""), 3000); // Clear the error after 3 seconds
			}
		} else {
			setError("Phase name cannot be empty."); // Show error if input is empty
			setTimeout(() => setError(""), 3000); // Clear the error after 3 seconds
		}
	};
	
	

	// const deletePhase = (id) => {
	// 	const updatedPhases = phases.filter((phase) => phase.id !== id);
	// 	setPhases(updatedPhases);
	// };
	const deletePhase = async (id) => {
		try {
		  // แสดงการยืนยันก่อนลบ
		  const isConfirmed = window.confirm('Delete phase warning?');
	  
		  if (!isConfirmed) {
			// หากผู้ใช้ยกเลิก ไม่ต้องดำเนินการต่อ
			return;
		  }
	  
		  // ส่งคำขอ DELETE ไปยัง Flask API
		  const response = await fetch(`${env.REACT_APP_API_PATH}/phase/delete/${id}`, {
		//   const response = await fetch(`127.0.0.1/phase/delete/${id}`, {
			method: 'DELETE', // ใช้ HTTP method DELETE
		  });
	  
		  if (!response.ok) {
			throw new Error('Failed to delete phase');
		  }
	  
		  // หากการลบสำเร็จ อัปเดต state phases โดยการกรอง phase ที่มี id นี้ออก
		  const updatedPhases = phases.filter((phase) => phase.id !== id);
		  setPhases(updatedPhases);
		} catch (error) {
		  console.error('Error deleting phase:', error);
		}
	  };
	  

	// const deletePhase = async (id) => {
	// 	try {
	// 	  // ส่งคำขอ DELETE ไปยัง Flask API
	// 	  const response = await fetch(`${env.REACT_APP_API_PATH}/phase/delete/${id}`, {
	// 		method: 'DELETE',  // ใช้ HTTP method DELETE
	// 	  });
	  
	// 	  if (!response.ok) {
	// 		throw new Error('Failed to delete phase');
	// 	  }
	  
	// 	  // หากการลบสำเร็จ อัปเดต state phases โดยการกรอง phase ที่มี id นี้ออก
	// 	  const updatedPhases = phases.filter((phase) => phase.id !== id);
	// 	  setPhases(updatedPhases);
	  
	// 	} catch (error) {
	// 	  console.error('Error deleting phase:', error);
	// 	}
	// };

	const editPhaseTitle = (id, newTitle) => {
		const updatedPhases = phases.map((phase) =>
			phase.id === id ? { ...phase, title: newTitle } : phase
		);
		setPhases(updatedPhases);
	};

	const updatePhaseStatusAutomatically = (id, taskStatus) => {
		const updatedPhases = phases.map((phase) =>
			phase.id === id
				? {
						...phase,
						status: taskStatus.every((task) => task.completed)
							? "Done"
							: "In Progress",
				  }
				: phase
		);
		setPhases(updatedPhases);
	};

	return (
		<div className="phase-page-container">
			<h1>Phase</h1>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button className="add-phase-button">Add Phase</Button>
				</DialogTrigger>

				<DialogContent>
					<DialogHeader>
						<DialogTitle>Add New Phase</DialogTitle>
					</DialogHeader>
					<div className="dialog-body">
						<Input
							type="text"
							placeholder="Enter phase title"
							value={dialogInput}
							onChange={(e) => setDialogInput(e.target.value)}
							className="dialog-input"
						/>
						{error && <p className="error-message">{error}</p>} {/* Show error message */}
					</div>
					{/* Adjusted DialogFooter */}
					<DialogFooter className="dialog-footer">
						<Button
							// onClick={addPhase}
							onClick={() => application.phaseHandler.addPhase(dialogInput)}
							className="dialog-button save"
						>
							Save
						</Button>
						<DialogClose asChild>
							<Button className="dialog-button cancel">
								Cancel
							</Button>
						</DialogClose>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			<div className="phases-list">
				{phases.map((phase) => (
					<Phase
						key={phase.id}
						phase={phase}
						deletePhase={deletePhase}
						editPhaseTitle={editPhaseTitle}
						updatePhaseStatusAutomatically={
							updatePhaseStatusAutomatically
						}
					/>
				))}
			</div>
		</div>
	);
};

export default PhasePage;
