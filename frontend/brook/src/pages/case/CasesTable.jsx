import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../../styles/page.module.css";
import {
	Dialog,
	DialogContent,
	DialogOverlay,
	DialogTrigger,
	DialogTitle,
} from "../../component/reusable/Dialog";
import Button from "../../component/reusable/Button";
import { Label } from "../../component/reusable/Label";
import { Input } from "../../component/reusable/Input";
import {
	Table,
	TableHeader,
	TableBody,
	TableHead,
	TableRow,
	TableCell,
} from "../../component/reusable/Table";
import {
	Select,
	SelectValue,
	SelectTrigger,
	SelectContent,
	SelectItem,
} from "../../component/reusable/Select";
import { useApplication } from "../../ApplicationContext";

export function CasesTable({ patient }) {
	const { application } = useApplication();
	const headers = [
		"Case",
		"Doctor ID",
		"Title",
		"Description",
		"Status",
		"Create At",
	];
	const navigate = useNavigate();
	const [selectedDoctorId, setSelectedDoctorId] = useState("");
	const [selectedTechnicians, setSelectedTechnicians] = useState([]);
	const [caseTitle, setCaseTitle] = useState("");
	const [caseDescription, setCaseDescription] = useState("");
	const [cases, setCases] = useState([]);
	const [doctors, setDoctors] = useState([]);
	const [technicians, setTechnicians] = useState([]);
	const [members, setMembers] = useState([]);
	const [error, setError] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [isDeleted, setIsDeleted] = useState();

	const handleTitleChange = (event) => {
		setCaseTitle(event.target.value);
	};

	const handleDoctorIdChange = (value) => {
		setSelectedDoctorId(value);
	};

	const handleTechniciansChange = (value) => {
		setSelectedTechnicians((prevSelectedTechnicians) => {
			if (prevSelectedTechnicians.includes(value)) {
				return prevSelectedTechnicians;
			}
			return [...prevSelectedTechnicians, value];
		});
	};

	const handleRemoveTechnician = (id) => {
		setSelectedTechnicians((prevSelectedTechnicians) =>
			prevSelectedTechnicians.filter((techId) => techId !== id)
		);
	};	

	const handleDescriptionChange = (event) => {
		setCaseDescription(event.target.value);
	};

	const handleCaseDelete = async (event, caseId) => {
		event.stopPropagation();
		const confirmDelete = window.confirm("Are you sure you want to delete this case?");
		if (!confirmDelete) return;
	
		try {
			const result = await application.caseHandler.deleteCaseByCaseId(caseId);
			console.log({ result });
			if (result.isSuccess) {
				alert(result.message);
				setIsDeleted(result);
			} else {
				alert(`Failed to delete case: ${result.message}`);
			}
		} catch (error) {
			console.error("Error deleting case:", error);
			alert("An unexpected error occurred.");
		}
	};

	const handleCaseEdit = async (event, caseId) => {
		event.stopPropagation();
	
		try {
			const result = await application.caseHandler.deleteCaseByCaseId(caseId);
			console.log({ result })
		} catch (error) {
			console.error(error);
		}
	};

	const handleAddCaseFormSubmit = async (event) => {
		event.preventDefault();
		try {
			const newCaseData = {
				patientId: patient.id,
				title: caseTitle,
				doctorId: selectedDoctorId,
				description: caseDescription,
			};

			const addedCase = await application.caseHandler.createCase(
				newCaseData
			);

			if (!addedCase) {
				throw new Error("Added new case failed. No case Added.");
			}
			if ("isSuccess" in addedCase && addedCase.isSuccess === false) {
				throw new Error(addedCase.message);
			}

			const membersAdded = [];

			if (selectedTechnicians.length > 0) {
				for (const techId of selectedTechnicians) {
					const addedResponse =
						await application.caseHandler.addCaseMember({
							caseId: addedCase.case.id,
							userId: Number(techId),
							isMember: 1,
						});
					membersAdded.push({
						caseId: addedCase.case.id,
						userId: Number(techId),
						response: addedResponse,
					});
				}
			}
			console.log({ membersAdded });
			setCases([...cases, addedCase]);

			setMembers((prevMembers) => [
				...prevMembers,
				...selectedTechnicians.map((technicianId) => ({
					caseId: addedCase.id,
					userId: technicianId,
					isMember: 1,
				})),
			]);

			setCaseTitle("");
			setCaseDescription("");
			setSelectedDoctorId("");
			setSelectedTechnicians([]);
		} catch (error) {
			setError("Failed to add case. Please try again.");
			alert(error.message);
			console.log({ error });
		}
	};

	useEffect(() => {
		async function fetchData() {
			try {
				const caseData =
					await application.caseHandler.getAllCaseByPatientId(
						patient.id
					);
				setCases(caseData);

				const options =
					await application.caseHandler.getAddCaseOptions();

				setDoctors(options.doctors);
				setTechnicians(options.technicians);

				// const memberData = await application.memberHandler.getAllMembers();
				// setMembers(memberData);
			} catch (error) {
				console.log(error);
				setError("Failed to load cases. Please try again.");
			} finally {
				setIsLoading(false);
			}
		}

		fetchData();
	}, [patient.id, isDeleted]);

	if (!cases) {
		return <div>Loading cases details...</div>;
	}

	const handleCasePhase = (id) => {
		navigate(`cases/${id}`);
	};

	return (
		<div className={styles.page}>
			<div className={styles.headerContainer}>
				<h1>Cases</h1>
				<Dialog>
					<DialogTrigger asChild>
						<Button>Add Case</Button>
					</DialogTrigger>

					<DialogOverlay className="dialog-overlay" />
					<DialogContent className="dialog-content">
						<DialogTitle>Add Case</DialogTitle>
						<form onSubmit={handleAddCaseFormSubmit}>
							<div>
								<Label>Patient ID: {patient.hn}</Label>
							</div>
							<div>
								<Label>Case Title:</Label>
								<Input
									type="text"
									placeholder="Enter case title"
									value={caseTitle}
									onChange={handleTitleChange}
									required
								/>
							</div>
							<div>
								<Label>Doctor ID:</Label>
								<Select
									value={selectedDoctorId || ""}
									onValueChange={(value) =>
										handleDoctorIdChange(value)
									}
								>
									<SelectTrigger>
										<SelectValue placeholder="Select Doctor">
											{selectedDoctorId ||
												"Select Doctor"}
										</SelectValue>
									</SelectTrigger>
									<SelectContent>
										{doctors.map((doctor) => (
											<SelectItem
												key={doctor.id}
												value={doctor.id}
											>
												{doctor.id}: {doctor.firstName}{" "}
												{doctor.lastName}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
							<div>
								<Label>Technicians:</Label>
								<div>
									{selectedTechnicians.map((technicianId) => {
										const technician = technicians.find(
											(t) => t.id.toString() === technicianId
										);
										return (
											<div key={`Technician${technicianId}`}>
												{technician ? `${technician.id}: ${technician.firstName} ${technician.lastName}` : "Technician not found"}
												<button onClick={() => handleRemoveTechnician(technicianId)}>
													Remove
												</button>
											</div>
										)
									})}
								</div>
								<Select
									onValueChange={(value) => handleTechniciansChange(value)}
								>
									<SelectTrigger>
										<SelectValue placeholder="Select Technicians">
											{selectedTechnicians.length > 0
												? `${selectedTechnicians.length} selected technicians`
												: "Select Technicians"}
										</SelectValue>
									</SelectTrigger>
									<SelectContent>
										{technicians.map((technician) => (
											<SelectItem
												key={`TechnicianOption${technician.id}`}
												value={technician.id.toString()}
											>
												{technician.id}: {technician.firstName} {technician.lastName}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>				
							<div>
								<Label>Description:</Label>
								<Input
									type="text"
									placeholder="Enter case description"
									value={caseDescription}
									onChange={handleDescriptionChange}
								/>
							</div>
							<div>
								<Label>Priority:</Label>
							</div>
							<Button type="submit">Save</Button>
						</form>
					</DialogContent>
				</Dialog>
			</div>

			{isLoading ? (
				<p>Loading cases...</p>
			) : error ? (
				<div className={styles.error}>{error}</div>
			) : (
				<ul className={styles.caseList}>
					{cases.length > 0 ? (
						<Table>
							<TableHeader>
								<TableRow>
									{headers.map((header) => (
										<TableHead key={`header${header}`}>
											{header}
										</TableHead>
									))}
									<TableHead>Action</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{cases.map((caseItem) => (
									<TableRow
										key={caseItem.id}
										onClick={() =>
											handleCasePhase(caseItem.id)
										}
									>
										<TableCell>{caseItem.id}</TableCell>
										<TableCell>
											{caseItem.doctorId}
										</TableCell>
										<TableCell>{caseItem.title}</TableCell>
										<TableCell>
											{caseItem.description}
										</TableCell>
										<TableCell>{caseItem.status}</TableCell>
										<TableCell>
											{caseItem.createdAt}
										</TableCell>
										<TableCell>
											<Button
												type="button"
												className={styles.editButton}
												onClick={(event) => handleCaseEdit(event, caseItem.id)}
											>
												Edit
											</Button>
										</TableCell>
										<TableCell>
											<Button
												type="button"
												className={styles.deleteButton}
												onClick={(event) => handleCaseDelete(event, caseItem.id)}
											>
												Delete
											</Button>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					) : (
						<p>No cases available.</p>
					)}
				</ul>
			)}
		</div>
	);
}
