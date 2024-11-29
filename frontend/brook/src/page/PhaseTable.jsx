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

const PhaseTable = ({ caseDetails }) => {
	const { application } = useApplication();
	const [phases, setPhases] = useState([]);
	const [dialogOpen, setDialogOpen] = useState(false);
	const [dialogInput, setDialogInput] = useState("");
	const [error, setError] = useState(""); // State for validation error message

	useEffect(() => {
		// ฟังก์ชัน fetch ข้อมูลจาก API
		const fetchPhases = async () => {
		  try {
			console.log("before fetch")
			const data = await application.phaseHandler.getPhaseByCaseId(caseDetails.id);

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
					<DialogFooter className="dialog-footer">
						<Button
							onClick={() => application.phaseHandler.addPhase(dialogInput, caseDetails.id)}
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
					/>
				))}
			</div>
		</div>
	);
};

export default PhaseTable;
