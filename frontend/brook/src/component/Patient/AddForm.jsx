import React, { useState, useCallback } from 'react';
import Button from "../reusable/Button";
import { Input } from "../reusable/Input";
import SelectComponent from "../reusable/Select";
import Form from "../reusable/Form";
import '../../styles/patientForm.css';
import { env } from "../../config/env";


const AddPatientsForm = ({ application }) => {
  const patientsForm = application.patient.addFormHandler;

  const [formValue, setFormValue] = useState(patientsForm.getDefaultField());
  const [selectedFile, setSelectedFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleInputChange = useCallback((field, value) => {
    patientsForm.setFormValue(field, value);
    setFormValue(patientsForm.getFormValue());
    setErrors(patientsForm.errors);
  }, [patientsForm]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    setErrors(patientsForm.errors);
  };

  const handleTelephoneChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,10}$/.test(value)) {
      handleInputChange('telephone', value);
    }
  };

  const resetForm = () => {
    patientsForm.resetForm();
    setFormValue(patientsForm.getFormValue());
    setErrors({});
    setSelectedFile(null);
    setIsSubmitting(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    const isValid = patientsForm.validateForm();
    setErrors(patientsForm.errors);

    if (!isValid) {
        setIsSubmitting(false);
        return; 
    }
    const formData = new FormData();
    Object.entries(formValue).forEach(([key, value]) => {
      formData.append(key, value);
    });
    if (selectedFile) {
      formData.append('image', selectedFile);
    }
    try {
      const response = await fetch(`${env.REACT_APP_API_PATH}/addPatient`, {
        method: 'POST',
        body: formData,
      });
      
      const result = await response.json();
  
      if (response.ok) {
        console.log('Form submitted successfully:', result);
        resetForm();
        setShowPopup(true); 
      } else {
        console.error('Error:', result.error);
        setErrors(result.error ? { general: result.error } : {});
      }
    } catch (error) {
      console.error('Fetch error:', error);
      setErrors({ general: 'Something went wrong. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const renderFormField = (name, label, type = "text", options = null, isFile = false) => (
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
            isFile 
              ? handleFileChange(e) 
              : name === 'telephone' 
              ? handleTelephoneChange(e) 
              : handleInputChange(name, e.target.value)
          }
          accept={isFile ? "image/*" : undefined}
        />
      )}
      {errors[name] && <span className="error-text">{errors[name]}</span>}
      {isFile && selectedFile && <span className="file-name">Selected file: {selectedFile.name}</span>}
    </div>
  );

  return (
    <div className="form-container">
      <h2>Add New Patient</h2>
      <Form onSubmit={handleSubmit}>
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
          <Button type="submit" className="button-primary" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit"}
          </Button>
          <Button type="button" variant="secondary" onClick={resetForm} className="button-secondary">
            Reset
          </Button>
        </div>
      </Form>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h3>Form Submitted Successfully!</h3>
            <Button onClick={() => {setShowPopup(false);}} className="button-primary">Close</Button>
          </div>
        </div>
      )}
    </div>
  );
};
export default AddPatientsForm;

    
  // const formattedDateOfBirth = formValue.dateOfBirth ? new Date(formValue.dateOfBirth).toLocaleDateString('en-GB') : '';
  // if (formattedDateOfBirth) {
  //   formValue.dateOfBirth = formattedDateOfBirth;
  // }