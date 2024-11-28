import React, { useState, useCallback, useEffect } from "react";
import Button from "../reusable/Button";
import { Input } from "../reusable/Input";
import {
	Select,
	SelectTrigger,
	SelectValue,
	SelectContent,
	SelectItem,
} from "../reusable/Select";
import Form from "../reusable/Form";
import "../../styles/patientForm.css";

const EditPatientsForm = ({ patientData, onSubmit, onClose, application }) => {
	const patientsForm = application.patientHandler;

	const [formValue, setFormValue] = useState(patientsForm.getDefaultField());
	const [errors, setErrors] = useState({});
	const [isSubmitting, setIsSubmitting] = useState(false);

	// Initialize form with patient's current data
	useEffect(() => {
		setFormValue({ ...patientData });
	}, [patientData]);

	const handleInputChange = useCallback(
		(field, value) => {
			setFormValue((prev) => ({ ...prev, [field]: value }));
		},
		[]
	);

	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsSubmitting(true);
		setErrors({});

		// Validate form
		if (!patientsForm.validateForm()) {
			setErrors(patientsForm.errors);
			setIsSubmitting(false);
			return;
		}

		try {
			const response = await patientsForm.editPatientByHN({
				hn: formValue.hn,
				updates: formValue,
			});

			if (response.success) {
				alert("Patient updated successfully.");
				onSubmit(); // Refresh parent data
				onClose(); // Close dialog
			} else {
				setErrors({ general: response.message });
			}
		} catch (error) {
			console.error("Error editing patient:", error);
		}

		setIsSubmitting(false);
	};

	const renderFormField = (
		name,
		label,
		type = "text",
		options = null,
		placeholder = ""
	) => (
		<div className="form-group">
			<label htmlFor={name}>{label}</label>
			{options ? (
				<Select
					value={formValue[name] || ""}
					onValueChange={(value) => handleInputChange(name, value)}
				>
					<SelectTrigger>
						<SelectValue placeholder={`Select ${label}`} />
					</SelectTrigger>
					<SelectContent>
						{options.map((option) => (
							<SelectItem key={option.value} value={option.value}>
								{option.label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			) : (
				<Input
					id={name}
					type={type}
					value={formValue[name] || ""}
					placeholder={placeholder || `Enter ${label}`}
					onChange={(e) =>
						handleInputChange(name, e.target.value)
					}
				/>
			)}
			{errors[name] && <span className="error-text">{errors[name]}</span>}
		</div>
	);

	return (
		<div className="form-container">
			<Form onSubmit={handleSubmit}>
				{renderFormField("hn", "Hospital Number", "text", null, "1234567")}
				{renderFormField("firstname", "First Name")}
				{renderFormField("lastname", "Last Name")}
				{renderFormField("dateOfBirth", "Birth Date", "date")}
				{renderFormField("gender", "Gender", "text", [
					{ label: "Male", value: "male" },
					{ label: "Female", value: "female" },
				])}
				{renderFormField("email", "Email", "email", null, "example@gmail.com")}
				{renderFormField("telephone", "Telephone", "tel", null, "0987643254")}

				<div className="submit-button-container">
					<Button
						type="submit"
						className="button-primary"
						disabled={isSubmitting}
					>
						{isSubmitting ? "Submitting..." : "Save Changes"}
					</Button>
					<Button
						type="button"
						variant="secondary"
						onClick={onClose}
						className="button-secondary"
					>
						Cancel
					</Button>
				</div>
			</Form>
		</div>
	);
};

export default EditPatientsForm;
