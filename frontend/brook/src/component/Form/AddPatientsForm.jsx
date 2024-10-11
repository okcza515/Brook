import Button from "../reusable/Button";
import { Input } from "../reusable/Input";
import React, { useState } from "react";
import addPatientForm from "../../core/addPatientForm"


const AddPatientsForm = () => {
  const patientsForm = new addPatientForm();
  
  const [formValue, setFormValue] = useState(patientsForm.getDefaultField());

  const setValueHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormValue((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted form value:", formValue);
    patientsForm.submitForm(formValue);
    
  };
 
 
  return (
    <>
      <form
        onSubmit={onSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "auto minmax(0, 1fr)",
          maxWidth: "20rem",
          gap: ".5rem",
        }}
      >
        <label htmlFor="patients-hn">patients-hn</label>
        <Input
          value={formValue["hn"]}
          id="patients-hn"
          name="hn"
          onChange={setValueHandler}
        />
        <label htmlFor="patients-firstName">patients-firstName</label>
        <Input
          value={formValue["firstName"]}
          id="patients-firstName"
          name="firstName"
          onChange={setValueHandler}
        />
        <label htmlFor="patients-lastName">patients-lastName</label>
        <Input
          value={formValue["lastName"]}
          id="patients-lastName"
          name="lastName"
          onChange={setValueHandler}
        />
        <label htmlFor="patients-birthDate">patients-birthDate</label>
        <Input
          value={formValue["birthDate"]}
          id="patients-birthDate"
          name="birthDate"
          type="date"
          onChange={setValueHandler}
        />
        <label htmlFor="patients-gender">patients-gender</label>
        <Input
          value={formValue["gender"]}
          id="patients-gender"
          name="gender"
          onChange={setValueHandler}
        />
        <label htmlFor="patients-email">patients-email</label>
        <Input
          value={formValue["email"]}
          id="patients-email"
          name="email"
          type="email"
          inputMode="email"
          onChange={setValueHandler}
        />
        <label htmlFor="patients-telephone">patients-telephone</label>
        <Input
          value={formValue["telephone"]}
          id="patients-telephone"
          name="telephone"
          type="tel"
          inputMode="tel"
          onChange={setValueHandler}
        />
        <Button type="submit">Add Patients</Button>
      </form>
    </>
  );
};

export default AddPatientsForm;
