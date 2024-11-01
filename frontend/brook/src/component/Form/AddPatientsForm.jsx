import Button from "../reusable/Button";
import { Input } from "../reusable/Input";
import React, { useState,useEffect } from "react";
import addPatientForm from "../../core/PatientAddFormHandler"

const AddPatientsForm = (application) => {
  const patientsForm = new addPatientForm();

  const [formValue, setFormValue] = useState(patientsForm.getDefaultField());
  const [selectedFile, setSelectedFile] = useState(null);
  const [errors, setErrors] = useState({});

  const setValueHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormValue((prev) => {
      return { ...prev, [name]: value };
    });
  };
  const onFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleTelephoneChange = (e) => {
    const value = e.target.value;

    if (/^\d{0,10}$/.test(value)) {
      setFormValue((prev) => {
        return { ...prev, telephone: value };
      });
    }
  };

  const validateForm = () => {
    let formErrors = {};
    let valid = true;

    if (!formValue.hn) {
      formErrors.hn = "required";
      valid = false;
    }
    if (!formValue.firstName) {
      formErrors.firstName = "required";
      valid = false;
    }
    if (!formValue.lastName) {
      formErrors.lastName = "required";
      valid = false;
    }
    if (!formValue.dateOfBirth) {
      formErrors.dateOfBirth = "required";
      valid = false;
    }
    if (!formValue.gender) {
      formErrors.gender = "required";
      valid = false;
    }
    if (!formValue.email) {
      formErrors.email = "required";
      valid = false;
    }
    if (!formValue.telephone) {
      formErrors.telephone = "required";
      valid = false;
    }
    // if (!selectedFile) {
    //   formErrors.uploadpicture = "required";
    //   valid = false;
    // }

    setErrors(formErrors);
    return valid;
  };


  const onSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      const formData = new FormData();
      formData.append("hn", formValue.hn);
      formData.append("firstName", formValue.firstName);
      formData.append("lastName", formValue.lastName);
      formData.append("dateOfBirth", formValue.dateOfBirth);
      formData.append("gender", formValue.gender);
      formData.append("email", formValue.email);
      formData.append("telephone", formValue.telephone);
      // formData.append("uploadpicture", selectedFile);

      console.log("Submitting the following data:", {
        hn: formValue.hn,
        firstName: formValue.firstName,
        lastName:formValue.lastName,
        dateOfBirth:formValue.dateOfBirth,
        gender:formValue.gender,
        email:formValue.email,
        telephone:formValue.telephone
    });

      // try {
      //   const response = await fetch("http://127.0.0.1:5000/add_patient", {
      //     method: "POST",
      //     body: formData,  // ส่งข้อมูลจากฟอร์มไปยัง backend
      //   });
  
      //   const result = await response.json();
  
      //   if (response.ok) {
      //     console.log("Patient added successfully!");
      //     console.log("Submitted form value:", result.data);  // ข้อมูลที่ส่งไป
      //   } else {
      //     console.log("Failed to add patient: " + result.error);  // แจ้งเตือนใน console กรณีไม่สำเร็จ
      //   }
      // } catch (error) {
      //   console.error("Error during form submission:", error);  // แจ้งเตือนข้อผิดพลาดใน console
      // }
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
        <select
          value={formValue["gender"]}
          id="patients-gender"
          name="gender"
          onChange={setValueHandler}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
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
        {/* <label htmlFor="patients-picture">Upload Picture</label> */}
        {/* <input
          type="file"
          id="patients-picture"
          name="image"
          accept="image/*"
          onChange={onFileChange}
        />
        <span style={{ color: 'red' }}>{errors.uploadpicture}</span> */}
        <div style={{ gridColumn: "1 / span 3", marginTop: '1rem' }} >
          <Button type="submit" style={{ width: '10rem' }} >Add Patients</Button>
        </div>

      </form>

    </>
  );
};

export default AddPatientsForm;
