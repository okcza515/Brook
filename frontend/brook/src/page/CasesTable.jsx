import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/page.module.css";
import {
	Dialog,
	DialogContent,
	DialogOverlay,
	DialogTrigger,
	DialogTitle,
} from "../component/reusable/Dialog";
import Button from "../component/reusable/Button";
import { Label } from "../component/reusable/Label";
import { Input } from "../component/reusable/Input";
import {
	Table,
	TableHeader,
	TableBody,
	TableHead,
	TableRow,
	TableCell,
} from "../component/reusable/Table";
import {
	Select,
	SelectValue,
	SelectTrigger,
	SelectContent,
	SelectItem,
} from "../component/reusable/Select";
import { useApplication } from "../ApplicationContext";

export function CasesTable({ patient }) {
	const application = useApplication();
	const headers = ["Case", "Doctor ID", "Title", "Description", "Status", "Create At"];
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

	const handleTitleChange = (event) => {
		setCaseTitle(event.target.value);
	};

	const handleDoctorIdChange = (event) => {
		setSelectedDoctorId(event.target.value);
	};

	const handleTechniciansChange = (event) => {
		const selectedOptions = Array.from(
			event.target.selectedOptions,
			(option) => option.value
		);
		setSelectedTechnicians((prevSelectedTechnicians) => [
			...prevSelectedTechnicians,
			...selectedOptions.filter(
				(technicianId) =>
					!prevSelectedTechnicians.includes(technicianId)
			),
		]);
	};

	const handleDescriptionChange = (event) => {
		setCaseDescription(event.target.value);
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

			const addedCase = await application.caseHandler.createCase(newCaseData);
			
			await Promise.all([
				application.caseHandler.addCaseMember({
					caseId: addedCase.id,
					userId: selectedTechnicians,
					isMember: 1,
				}),
				...selectedTechnicians.map((technicianId) =>
					application.caseHandler.addCaseMember({
						caseId: addedCase.id,
						userId: Number(technicianId),
						isMember: 1,
					})
				),
			]);

			setCases([...cases, addedCase]);

			setMembers((prevMembers) => [
				...prevMembers,
				{ caseId: addedCase.id, userId: selectedTechnicians, isMember: 1 },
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
		}
	};

	useEffect(() => {
		async function fetchData() {
			try {
				const caseData = await application.caseHandler.getAllCaseByPatientId(patient.id);
				console.log("Fetched case data:", caseData);
				setCases(caseData);

				const role = await application.userHandler.getAllRole();
				const userData = await application.userHandler.getAllUser();

				const doctors = await application.doctorHandler.getAllDoctor();
				setDoctors(doctors);

				const technicians = userData.filter((user) => user.role === role["TECHNICIAN"]);
				setTechnicians(technicians);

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
	}, [patient.id]);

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
							{/* <div>
								<Label>Doctor ID:</Label>
								<Select value={selectedDoctorId} onValueChange={handleDoctorIdChange}>
									<SelectTrigger>
										<SelectValue placeholder="Select Doctor" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="none">--Select--</SelectItem>
										{doctors.map((doctor) => (
											<SelectItem key={doctor.id} value={doctor.id}>
												{doctor.id}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div> */}
							<div>
								<Label>Doctor ID:</Label>
								<select
									id="doctor-dropdown"
									value={selectedDoctorId}
									onChange={handleDoctorIdChange}
								>
									<option value="">--Select--</option>
									{doctors.length > 0 ? (
										doctors.map((doctor) => (
											<option
												key={doctor.id}
												value={doctor.id}
											>
												{doctor.id}
											</option>
										))
									) : (
										<option disabled>No doctors...</option>
									)}
								</select>
							</div>
							<div>
								<Label>Technicians:</Label>
								<div>
									{selectedTechnicians.map((technicianId) => {
										const technician = technicians.find((t) => t.id.toString() === technicianId);
										return (
											<div key={technicianId}>
												{technician ? technician.id : "Technician not found"}
											</div>
										);
									})}
								</div>
								<select
									id="technician-dropdown"
									value={selectedTechnicians}
									onChange={handleTechniciansChange}
								>
									<option value="">--Select--</option>
									{technicians.map((technician) => (
										<option key={technician.id} value={technician.id}>
											{technician.id}
										</option>
									))}
								</select>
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
									{headers.map((header, index) => (
										<TableHead key={index}>{header}</TableHead>
									))}
									<TableHead>Action</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{cases.map((caseItem) => (
									<TableRow key={caseItem.id} onClick={() => handleCasePhase(caseItem.id)}>
										<TableCell>{caseItem.id}</TableCell>
										<TableCell>{caseItem.doctorId}</TableCell>
										<TableCell>{caseItem.title}</TableCell>
										<TableCell>{caseItem.description}</TableCell>
										<TableCell>{caseItem.status}</TableCell>
										<TableCell>{caseItem.createdAt}</TableCell>
										<TableCell>
											<Button type="button" className={styles.deleteButton}>Delete</Button>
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
