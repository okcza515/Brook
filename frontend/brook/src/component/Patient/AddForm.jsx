import React, { useState, useCallback } from 'react';
import Button from "../reusable/Button";
import { Input } from "../reusable/Input";
import SelectComponent from "../reusable/Select";
import Form from "../reusable/Form";
import '../../styles/patientForm.css';

const AddPatientsForm = ({ application }) => {
  const patientsForm = application.patient.addFormHandler;

  const [formValue, setFormValue] = useState(patientsForm.getDefaultField());
  const [selectedFile, setSelectedFile] = useState(null);
  const [errors, setErrors] = useState({});

  // Callback to handle form input changes and update both state and the handler
  const handleInputChange = useCallback((field, value) => {
    patientsForm.setFormValue(field, value); // Update the value in the handler
    setFormValue(patientsForm.getFormValue()); // Update the state
    setErrors(patientsForm.errors); // Update the errors
  }, [patientsForm]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file); // Store selected file in state
    patientsForm.setSelectedFile(file); // Update the file in the handler
  };

  const handleTelephoneChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,10}$/.test(value)) { // Allow only numeric values with max 10 digits
      setFormValue((prev) => ({ ...prev, telephone: value }));
      patientsForm.setFormValue('telephone', value); // Update telephone in the handler
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({}); // Clear any previous errors
  
    if (patientsForm.validateForm()) {
      const transformedData = patientsForm.getFormValue();
      console.log('Form data:', transformedData); // Log the form data
      console.log('Selected File:', selectedFile); // Log the selected file
      patientsForm.submitForm(); // Submit the form
      patientsForm.resetForm(); // Reset form after submission
      setFormValue(patientsForm.getFormValue()); // Reset state to match the handler's default field
    } else {
      setErrors(patientsForm.errors); // Display errors if form is invalid
    }
  };

  const handleReset = () => {
    patientsForm.resetForm();
    setFormValue(patientsForm.getFormValue());
    setErrors({});
    setSelectedFile(null); // Reset the selected file
  };

  const renderFormField = (name, label, type = "text", options = null, isFile = false) => {
    return (
      <div className="form-group">
        <label htmlFor={name}>{label}</label>
        {options ? (
          <SelectComponent
            placeholder={`Select ${label}`}
            options={options}
            value={formValue[name] || ''}
            onValueChange={(value) => handleInputChange(name, value)}
          />
        ) : (
          <Input
            id={name}
            type={isFile ? "file" : type}
            value={formValue[name] || ''}
            onChange={(e) => 
              name === 'telephone' 
                ? handleTelephoneChange(e) 
                : isFile 
                  ? handleFileChange(e) 
                  : handleInputChange(name, e.target.value)
            }
            accept={isFile ? "image/*" : undefined}
          />
        )}
        {errors[name] && <span className="error-text">{errors[name]}</span>}
      </div>
    );
  };

  return (
    <div className="form-container">
      <h2>Add New Patient</h2>
      <Form onSubmit={handleSubmit} >
        {renderFormField('hn', 'Hospital Number')}
        {renderFormField('firstname', 'First Name')}
        {renderFormField('lastname', 'Last Name')}
        {renderFormField('dateOfBirth', 'Birth Date', 'date')}
        {renderFormField('gender', 'Gender', 'text', [
          { label: "Male", value: "male" },
          { label: "Female", value: "female" }
        ])}
        {renderFormField('email', 'Email', 'email')}
        {renderFormField('telephone', 'Telephone', 'tel')}
        {renderFormField('image', 'Upload Picture', 'file', null, true)}

        <div className="submit-button-container">
          <Button type="submit" className="button-primary">
            Submit
          </Button>
          <Button type="button" variant="secondary" onClick={handleReset} className="button-secondary">
            Reset
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default AddPatientsForm;
