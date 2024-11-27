import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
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

const IS_TEST = false;

export function CasesPage({ application }) {
	const navigate = useNavigate();
	const location = useLocation();
	const patientId = location.state?.patientId;
	const [selectedDoctorId, setSelectedDoctorId] = useState("");
	const [selectedTechnicians, setSelectedTechnicians] = useState([]);
	const [caseTitle, setCaseTitle] = useState("");
	const [caseDescription, setCaseDescription] = useState("");
	const [cases, setCases] = useState([]);
	const [doctors, setDoctors] = useState([]);
	const [technicians, setTechnicians] = useState([]);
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
			const newCase = {
				title: caseTitle,
				doctorId: selectedDoctorId,
				technicians: selectedTechnicians,
				diagnosingDescription: caseDescription,
			};

			const addedCase = await application.caseHandler.createCase(newCase);
			setCases([...cases, addedCase]);

			// // Clear the form
			// setCaseTitle("");
			// setCaseDescription("");
			// setSelectedDoctorId("");
		} catch (error) {
			setError("Failed to add case. Please try again.");
		}
	};

	useEffect(() => {
		// if (!patientId) return;

		async function fetchData() {
			try {
				const caseData = await application.caseHandler.getAllCases();
				setCases(caseData);

				const userData = await application.userHandler.getAllUser();

				const doctors = userData.filter((user) => user.role === 1);
				setDoctors(doctors);

				const technicians = userData.filter((user) => user.role === 2);
				setTechnicians(technicians);
			} catch (error) {
				setError("Failed to load cases. Please try again.");
			} finally {
				setIsLoading(false);
			}
		}

		fetchData();
	}, [application, patientId]);

	if (!patientId && IS_TEST) {
		return <p>No patient selected. Please go back and select a patient.</p>;
	}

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
								<Label>Patient ID: {patientId}</Label>
								{/* retrive patient id from previous page */}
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
									{selectedTechnicians.length > 0 ? (
										selectedTechnicians.map((technicianId) => {
										const technician = technicians.find((t) => t.id.toString() === technicianId);
										return (
											<div key={technicianId}>
											{technician ? technician.id : "Technician not found"}
											</div>
										);
										})
									) : (
										<div>No technicians selected.</div>
									)}
								</div>
								<select
									id="technician-dropdown"
									value={selectedTechnicians}
									onChange={handleTechniciansChange}
								>
									{technicians.length > 0 ? (
										technicians.map((technician) => (
											<option
												key={technician.id}
												value={technician.id}
											>
												{technician.id}
											</option>
										))
									) : (
										<option disabled>
											No technicians...
										</option>
									)}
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
									<TableHead>Case</TableHead>
									<TableHead>Doctor ID</TableHead>
									<TableHead>Title</TableHead>
									<TableHead>Description</TableHead>
									<TableHead>Status</TableHead>
									<TableHead>Create At</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{cases.map((caseItem) => (
									// <TableRow key={caseItem.id} onClick={() => navigate(`phases/${phaseId}`)}>
									<TableRow key={caseItem.id}>
										<TableCell>{caseItem.id}</TableCell>
										<TableCell>
											{caseItem.doctorId}
										</TableCell>
										<TableCell>{caseItem.title}</TableCell>
										<TableCell>
											{caseItem.diagnosingDescription}
										</TableCell>
										<TableCell>{caseItem.status}</TableCell>
										{/* <TableCell>{new Date(caseItem.createAt).toLocaleString()}</TableCell> */}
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
