import React from "react";
import { Controller } from "react-hook-form";
import Button from "../reusable/Button";
import { Input } from "../reusable/Input";
import { Label } from "../reusable/Label";
import styles from "./DoctorForm.module.css";
import { BrookApplication } from "../../core/BrookApplication";
import { useApplication } from "../../ApplicationContext";

/**
 * InputField component renders a controlled input field with label and error handling.
 *
 * @param {Object} props - Props for the InputField component.
 * @param {import('react-hook-form').Control} props.control - The control object from react-hook-form.
 * @param {string} props.name - The name of the input field.
 * @param {string} props.label - The label text for the input field.
 * @param {string} [props.placeholder] - The placeholder text for the input field.
 * @param {Object} [props.props] - Additional props for the input component.
 * @returns {JSX.Element} The rendered InputField component.
 */
const InputField = ({ control, name, label, placeholder = "", ...props }) => (
  <Controller
    control={control}
    name={name}
    render={({ field, fieldState: { error } }) => (
      <div className={styles.formGroup}>
        <Label htmlFor={field.name}>
          {label.charAt(0).toUpperCase() + label.slice(1)}
        </Label>
        <Input
          placeholder={placeholder}
          id={field.name}
          {...field}
          {...props}
        />
        {error?.message && (
          <span className={styles.errorText}>{error.message}</span>
        )}
      </div>
    )}
  />
);

/**
 * EditDoctorForm renders a form for editing an existing doctor's details.
 *
 * @param {Object} props - Props for the EditDoctorForm component.
 * @param {BrookApplication} props.application - The BrookApplication instance for handling application-wide logic.
 * @param {Object} props.doctorData - The existing doctor data to populate the form.
 * @returns {JSX.Element} The rendered EditDoctorForm component.
 */
const EditDoctorForm = ({ doctorData }) => {
  const { doctorFormBuilder } = useApplication();

  // Initialize form with default values
  const { handleSubmit, control } = doctorFormBuilder.form({
    defaultValues: doctorData,
  });

  return (
    <form
      onSubmit={handleSubmit(doctorFormBuilder.onUpdate)} // Use the update handler
      className={styles.form}
    >
      <InputField
        control={control}
        name="firstName"
        label="first name"
        placeholder=""
      />
      <InputField
        control={control}
        name="lastName"
        label="last name"
        placeholder=""
      />
      <InputField
        control={control}
        name="email"
        label="email"
        placeholder=""
      />
      <InputField
        control={control}
        name="password"
        label="password"
        placeholder=""
        type="password"
      />
      <InputField
        control={control}
        name="medicalLicense"
        label="medical license"
        placeholder=""
      />
      <InputField
        control={control}
        name="hospital"
        label="hospital name"
        placeholder=""
      />
      <Button type="submit">Update</Button>
    </form>
  );
};

export default EditDoctorForm;
