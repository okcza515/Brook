import AddDoctorForm from "../../component/Doctor/AddDoctorForm";

import { useState, useEffect } from "react";
import Button from "../../component/reusable/Button";
import {
	Table,
	TableHeader,
	TableBody,
	TableRow,
	TableHead,
	TableCell,
} from "../../component/reusable/Table";
import {
	Dialog,
	DialogTrigger,
	DialogContent,
	DialogHeader,
	DialogClose,
	DialogTitle,
	DialogFooter,
} from "../../component/reusable/Dialog";
import { useApplication } from "../../ApplicationContext";
import pageStyles from "../../styles/page.module.css";

const AddDoctorDialog = () => {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button>Add Doctor</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Add New Doctor</DialogTitle>
				</DialogHeader>
				<AddDoctorForm />
				<DialogFooter>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

const EditDoctorDialog = () => {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button>Edit Doctor</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Edit Doctor</DialogTitle>
				</DialogHeader>
				<AddDoctorForm />
			</DialogContent>
		</Dialog>
	);
};

const DeleteDoctor = () => {
	return <Button>Delete</Button>;
};

const DoctorsTable = () => {
	const { application } = useApplication();

	const [doctorsTable, setDoctorsTable] = useState({
		header: [],
		data: [],
	});

	useEffect(() => {
		application.doctorFormBuilder.fetchDoctorAll().then((data) => {
			const headers = data.length > 0 ? Object.keys(data[0]) : [];
			setDoctorsTable({
				header: headers,
				data,
			});
		});
	}, []);

	return (
		<div className={pageStyles.page}>
			<div className={pageStyles.headerContainer}>
				<h1>Doctors</h1>
				<AddDoctorDialog />
			</div>

			<Table>
				<TableHeader>
					<TableRow>
						{doctorsTable.header.map((header, index) => (
							<TableHead key={index}>{header}</TableHead>
						))}
						<TableHead>action</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{doctorsTable.data.map((doctor) => (
						<TableRow key={doctor.id}>
							{Object.keys(doctor).map((key) => (
								<TableCell>{doctor[key]}</TableCell>
							))}
							<TableCell>
								<EditDoctorDialog />
								<DeleteDoctor />
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
};
export default DoctorsTable;
