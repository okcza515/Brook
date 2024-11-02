import Button from "../reusable/Button";
import { Input } from "../reusable/Input";
import React, { useState, useEffect } from "react";
import { Select } from "../reusable/Select"
// import Form from "../reusable/Form"
const AddPatientsForm = ({ application }) => {
  const patientsForm = application.patient.addFormHandler;

  const [formValue, setFormValue] = useState(patientsForm.getDefaultField());
  const [selectedFile, setSelectedFile] = useState(null);
  const [errors, setErrors] = useState({});

  const setValueHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    // Update both local state and the handler
    patientsForm.setFormValue(name, value); // Update the handler first
    setFormValue(patientsForm.getFormValue()); // Then update the local state
  };

  useEffect(() => {
  }, [patientsForm.formValue]); // Depend on formValue inside PatientHandler


  const onFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    patientsForm.setSelectedFile(file); // Update the handler
  };

  const handleTelephoneChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,10}$/.test(value)) { // ตรวจสอบเงื่อนไขใน component เอง
      setFormValue((prev) => ({ ...prev, telephone: value }));
      patientsForm.handleTelephoneChange(value); // อัปเดตค่าใน handler ด้วย
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (patientsForm.validateForm()) { // Validate the form
      console.log("Form is valid!"); // Form is valid
      patientsForm.submitForm(); // Call submitForm to log the submitted data
      setErrors({});
    } else {
      console.log("Form errors: ", patientsForm.errors); // Log any validation errors
      setErrors({ ...patientsForm.errors });
    }
  };

  return (
    <>
      <form
        onSubmit={onSubmit} method="POST"
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr auto",
          maxWidth: "25rem",
          gap: ".5rem",
          padding: "10px",
        }}
      >
        <label htmlFor="patients-hn">Hospital number</label>
        <Input
          value={formValue["hn"]}
          id="patients-hn"
          name="hn"
          onChange={setValueHandler}
        />
        <span style={{ color: 'red' }}>{errors.hn}</span>
        <label htmlFor="patients-firstName">FirstName</label>
        <Input
          value={formValue["firstName"]}
          id="patients-firstName"
          name="firstName"
          onChange={setValueHandler}
        />
        <span style={{ color: 'red' }}>{errors.firstName}</span>
        <label htmlFor="patients-lastName">LastName</label>
        <Input
          value={formValue["lastName"]}
          id="patients-lastName"
          name="lastName"
          onChange={setValueHandler}
        />
        <span style={{ color: 'red' }}>{errors.lastName}</span>
        <label htmlFor="patients-birthDate">BirthDate</label>
        <Input
          value={formValue["dateOfBirth"]}
          id="patients-birthDate"
          name="dateOfBirth"
          type="date"
          onChange={setValueHandler}
        />
        <span style={{ color: 'red' }}>{errors.birthDate}</span>
        <label htmlFor="patients-gender">Gender</label>
        <Select
          value={formValue["gender"]}
          id="patients-gender"
          name="gender"
          options={[
            { value: '', label: 'Select Gender' },
            { value: 'male', label: 'Male' },
            { value: 'female', label: 'Female' }
          ]}
          onChange={setValueHandler}
        />
        <span style={{ color: 'red' }}>{errors.gender}</span>
        <label htmlFor="patients-email">Email</label>
        <Input
          value={formValue["email"]}
          id="patients-email"
          name="email"
          type="email"
          inputMode="email"
          placeholder="example@gmail.com"
          onChange={setValueHandler}
        />
        <span style={{ color: 'red' }}>{errors.email}</span>
        <label htmlFor="patients-telephone">Telephone</label>
        <Input
          value={formValue["telephone"]}
          id="patients-telephone"
          name="telephone"
          type="tel"
          inputMode="tel"
          placeholder="0862377317"
          onChange={handleTelephoneChange}
        />
        <span style={{ color: 'red' }}>{errors.telephone}</span>
        <label htmlFor="patients-picture">Upload Picture</label>
        <input
          type="file"
          id="patients-picture"
          name="image"
          accept="image/*"
          onChange={onFileChange}
        />
        <span style={{ color: 'red' }}>{errors.uploadpicture}</span>
        <div >
          <Button type="submit">Add Patient</Button>
        </div>

      </form>
    </>
  );
};

export default AddPatientsForm;
