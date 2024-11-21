import AddDoctorForm from "../component/Doctor/AddDoctorForm";
import Button from "../component/reusable/Button";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "../component/reusable/Dialog";
const DoctorPage = ({ application }) => {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button>Add doctor</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Add doctor form</DialogTitle>
				</DialogHeader>
				<AddDoctorForm application={application} />
			</DialogContent>
		</Dialog>
	);
};

export default DoctorPage;
