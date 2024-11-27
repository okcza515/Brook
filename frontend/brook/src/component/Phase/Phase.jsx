import React, { useState } from "react";
import "../../styles/Phase.css";
import "../../styles/DialogPhase.css";

import Button from "../reusable/Button";
import { useNavigate } from "react-router-dom";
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

const Phase = ({
	phase,
	deletePhase,
	editPhaseTitle,
	updatePhaseStatusAutomatically,
}) => {
	const [dialogOpen, setDialogOpen] = useState(false);
	const [editInput, setEditInput] = useState(phase.title);
	const navigate = useNavigate();

	const goToTasks = () => {
		navigate(`/tasks/${phase.id}`);
	};

	// const handleSaveEdit = () => {
	// 	editPhaseTitle(phase.id, editInput);
	// 	setDialogOpen(false);
	// };

	const handleSaveEdit = async () => {
		// Create the payload for the API request
		const payload = {
			id: phase.id,
			phaseName: editInput, // The updated phase name
		};
	
		try {
			// Send the POST request to the Flask API
			const response = await fetch("http://127.0.0.1:5000/phase/editPhase", {
				method: "POST", // Change method to POST
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(payload), // Convert the payload to JSON format
			});
	
			// Handle the response
			if (response.ok) {
				const data = await response.json();
				console.log("Phase updated successfully:", data);
				// Optionally reload the data or update the UI
			} else {
				console.error("Failed to update phase:", response.status, response.statusText);
			}
		} catch (error) {
			console.error("Error while updating phase:", error);
		} finally {
			setDialogOpen(false); // Close the dialog
		}
	};
	


	// const editTitle = (event) => {
	// 	console.log(event.target.value)
	// }

	return (
		<div className="phase-container">
			<div className="phase-header">
				<h3 className="phase-title">{phase.title}</h3>
				<span
					className={`phase-status ${
						phase.status === "Done" ? "completed" : "in-progress"
					}`}
				>
					{phase.status}
				</span>
			</div>
			<div className="phase-actions">
				<div className="phase-actions-left">
					<Button onClick={goToTasks} className="phase-button">
						View Tasks
					</Button>
				</div>
				<div className="phase-actions-right">
					<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
						<DialogTrigger asChild>
							<Button className="phase-button">Edit</Button>
						</DialogTrigger>

						<DialogContent>
							<DialogHeader>
								<DialogTitle>Edit Phase Title</DialogTitle>
							</DialogHeader>
							<div className="dialog-body">
								<Input
									type="text"
									value={editInput}
									onChange={(e) =>
										setEditInput(e.target.value)
									}
									className="dialog-input"
								/>
							</div>
							<DialogFooter className="dialog-footer">
								<Button
									onClick={handleSaveEdit}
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
					<Button
						onClick={() => deletePhase(phase.id)}
						className="phase-button delete"
					>
						Delete
					</Button>
				</div>
			</div>
		</div>
	);
};

export default Phase;
