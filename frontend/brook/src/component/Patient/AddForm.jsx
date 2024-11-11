import Button from "../reusable/Button";
import { Input } from "../reusable/Input";
import React, { useState, useEffect } from "react";
import  SelectComponent  from "../reusable/Select"
import Form from "../reusable/Form"
import '../../styles/form.css'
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

  // const onSubmit = async (e) => {
  //   e.preventDefault();

  //   if (patientsForm.validateForm()) { // Validate the form
  //     console.log("Form is valid!"); // Form is valid
  //     patientsForm.submitForm(); // Call submitForm to log the submitted data
  //     setErrors({});
  //   } else {
  //     console.log("Form errors: ", patientsForm.errors); // Log any validation errors
  //     setErrors({ ...patientsForm.errors });
  //   }
  // };
  const onSubmit = async (e) => {
    e.preventDefault();
  
    if (patientsForm.validateForm()) {
      console.log("Form is valid!");
  
      // สร้าง FormData เพื่อส่งข้อมูลฟอร์ม รวมถึงไฟล์
      const formData = new FormData();
      formData.append("hn", formValue.hn);
      formData.append("firstName", formValue.firstName);
      formData.append("lastName", formValue.lastName);
      formData.append("dateOfBirth", formValue.dateOfBirth);
      formData.append("gender", formValue.gender);
      formData.append("email", formValue.email);
      formData.append("telephone", formValue.telephone);
      if (selectedFile) {
        formData.append("image", selectedFile); // ส่งไฟล์
      }
  
      try {
        const response = await fetch('/patient', {
          method: 'POST',
          body: formData,
        });
  
        if (response.ok) {
          alert("Patient added successfully!");
        } else {
          alert("Failed to add patient.");
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        alert("An error occurred while submitting the form.");
      }
  
      setErrors({});
    } else {
      console.log("Form errors:", patientsForm.errors);
      setErrors({ ...patientsForm.errors });
    }
  };

  return (
    <>
      <Form
        onSubmit={onSubmit} method="POST"
        className={"form-container"}
      >
        <label htmlFor="patients-hn">Hospital number</label>
        <Input
          value={formValue["hn"]}
          id="patients-hn"
          name="hn"
          onChange={setValueHandler}
        />
        <div className="error-text">{errors.hn}</div>
        <label htmlFor="patients-firstName">FirstName</label>
        <Input
          value={formValue["firstName"]}
          id="patients-firstName"
          name="firstName"
          onChange={setValueHandler}
        />
        <div className="error-text">{errors.firstName}</div>
        <label htmlFor="patients-lastName">LastName</label>
        <Input
          value={formValue["lastName"]}
          id="patients-lastName"
          name="lastName"
          onChange={setValueHandler}
        />
        <div className="error-text">{errors.lastName}</div>
        <label htmlFor="patients-birthDate">BirthDate</label>
        <Input
          value={formValue["dateOfBirth"]}
          id="patients-birthDate"
          name="dateOfBirth"
          type="date"
          onChange={setValueHandler}
        />
        <div className="error-text">{errors.dateOfBirth}</div>
        <label htmlFor="patients-gender">Gender</label>
        <SelectComponent
          placeholder="Select Gender"
          options={[
            { label: "Male", value: "male" },
            { label: "Female", value: "female" }
          ]}
          value={formValue["gender"]}
          onValueChange={(value) => setValueHandler({ target: { name: 'gender', value } })}
        />
        <div className="error-text">{errors.gender}</div>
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
        <div className="error-text">{errors.email}</div>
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
        <div className="error-text">{errors.telephone}</div>
        <label htmlFor="patients-picture">Upload Picture</label>
        <input
          type="file"
          id="patients-picture"
          name="image"
          accept="image/*"
          onChange={onFileChange}
        />
        <div className="error-text">{errors.image}</div>
        <div >
          <Button type="submit" >AddPatient</Button>
        </div>

      </Form>

    </>
  );
};

export default AddPatientsForm;
