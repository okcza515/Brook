import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { useForm } from "react-hook-form";
import { POST } from "../util/RequestUtil";

const doctorFormSchema = z.object({
	firstName: z.string().min(1, "First name is required."),
	lastName: z.string().min(1, "Last name is required."),
	email: z
		.string()
		.min(1, "Email is required.")
		.email("Invalid email format."),
	medicalLicense: z.string().min(1, "Medical License is required."),
	hospital: z.string().min(1, "Hospital name is required."),
	ownedCase: z.string(),
	password: z
		.string()
		.min(8, "Password must contain at least 8 characters.")
		.regex(/[A-Z]/, "Password must contain at least 1 capital letter.")
		.regex(/[a-z]/, "Password must contain at least 1 lowercase letter.")
		.regex(
			/[`!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?~ ]/,
			"Password must contain at least 1 special character."
		),
	role: z
		.string()
		.transform((v) => parseInt(v, 10))
		.refine((v) => !isNaN(v), "Role must be a valid number."),
});

export class DoctorFormBuilder {
	constructor(rootURL) {
		this.rootURL = rootURL;

		this.schema = doctorFormSchema;
		this.resolver = zodResolver(this.schema);
		this.defaultValue = {
			firstName: "",
			lastName: "",
			email: "",
			medicalLicense: "",
			hospital: "",
			ownedCase: "",
			password: "",
			role: "2", // Default value for role
			userId: "",
		};
	}

	form = () =>
		useForm({
			defaultValues: this.defaultValue,
			resolver: this.resolver,
		});

	onSubmit = async (data) => {
		await POST(`${this.rootURL}/doctor/register`, data);
	};

	// NOTE - LOGIN

	fetchDoctorAll = async () => {
		try {
			const res = await fetch(`${this.rootURL}/doctor`);
			const { data } = await res.json();

			return data.map((item) => ({
				doctorId: item.id,
				name: `${item.firstName} ${item.lastName}`,
				email: item.email,
				hospital: item.hospital,
				medicalLicense: item.medicalLicense,
				caseMember: item.isMemberOfCase.length,
				ownedCase: item.ownedCase.length,
			}));
		} catch (err) {
			throw new Error(err);
		}
	};
}

export class DoctorHandler {
	constructor(rootURL) {
		this.rootURL = rootURL;
	}

	async getAllDoctor() {
		try {
			const response = await fetch(`${this.rootURL}/doctor`, {
				credentials: "include",
			});

			if (!response.ok) {
				const errorMessage = await response.text();
				console.error("Error response:", errorMessage);
				throw new Error(`Error adding case member: ${response.status} - ${errorMessage}`);
			}

			const { data } = await response.json();
			return data;
		} catch (error) {
			console.error("Error adding case member:", error);
			throw error;
		}
	}
}