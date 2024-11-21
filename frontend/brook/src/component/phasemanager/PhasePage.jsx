import React, { useState, useEffect } from "react";
import Phase from "./Phase";
import "./styles/PhasePage.css";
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

const PhasePage = () => {
	const [phases, setPhases] = useState([]);
	const [dialogOpen, setDialogOpen] = useState(false);
	const [dialogInput, setDialogInput] = useState("");

	useEffect(() => {
		// Mock data (หรือดึงข้อมูลจริงจาก API)
		const fetchPhases = async () => {
			const initialPhases = [
				{ id: 1, title: "Phase 1", status: "In Progress", tasks: [] },
				{ id: 2, title: "Phase 2", status: "Done", tasks: [] },
			];
			setPhases(initialPhases);
		};
		fetchPhases();
	}, []);

	const addPhase = () => {
		if (dialogInput.trim()) {
			const newPhase = {
				id: phases.length + 1,
				title: dialogInput,
				status: "In Progress",
				tasks: [],
			};
			setPhases([...phases, newPhase]);
			setDialogInput("");
			setDialogOpen(false);
		}
	};

	const deletePhase = (id) => {
		const updatedPhases = phases.filter((phase) => phase.id !== id);
		setPhases(updatedPhases);
	};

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
			<h1>Phase Manager</h1>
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
					</div>
					{/* Adjusted DialogFooter */}
					<DialogFooter className="dialog-footer">
						<Button
							onClick={addPhase}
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
