import React, { useState, useCallback } from 'react';
import Button from "../reusable/Button";
import { Input } from "../reusable/Input";
import SelectComponent from "../reusable/Select";
import Form from "../reusable/Form";
import '../../styles/patientForm.css';
import DatePickerComponent from '../reusable/Datapicker';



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
    if (file) {
      console.log(file);
      setSelectedFile(file);
      patientsForm.setSelectedFile(file); 
      patientsForm.validateField('image');
      setErrors(patientsForm.errors);
    }
  };
  

  const handleTelephoneChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,10}$/.test(value)) {
      handleInputChange('telephone', value);
    }
  };

  const handleHNChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,7}$/.test(value)) { // อนุญาตเฉพาะตัวเลขและจำกัดความยาวไม่เกิน 7 ตัว
      handleInputChange('hn', value);
    }
  };
  

  const resetForm = () => {
    patientsForm.resetForm();
    setFormValue(patientsForm.getFormValue());
    setErrors({});
    setSelectedFile(null);
    setIsSubmitting(false);
    setShowPopup(false);
    document.getElementById('image').value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    if (!patientsForm.validateForm()) { 
      setErrors({ ...patientsForm.errors });
      setIsSubmitting(false);
      return; 
    }
     
    if (!selectedFile) {
      setErrors({ image: 'Please upload an image.' });
      setIsSubmitting(false);
    return;
    }
    const response = await patientsForm.submitToAPI();
  
    if (response.success) {
      console.log("Form submitted successfully:", response.data);
      resetForm();
      setShowPopup(true);
    } else {
      console.error("Submission errors:", response.errors);
      setErrors(response.errors);
    }
  
    setIsSubmitting(false);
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
              : name === 'hn' 
              ? handleHNChange(e) 
              : handleInputChange(name, e.target.value)
             
          }
          accept={isFile ? "image/*" : undefined}
        />
      )}
      {errors[name] && <span className="error-text">{errors[name]}</span>}
      {isFile && selectedFile && <span className="file-name">Selected file: {selectedFile.name}</span>}
    </div>
  );
  // const renderFormField = (name, label, type = "text", options = null, isFile = false, isMonthYearPicker = false) => (
  //   <div className="form-group">
  //     <label htmlFor={name}>{label}</label>
  //     {isMonthYearPicker ? (
  //       <DatePickerComponent
  //         selectedDate={formValue[name]}
  //         onDateChange={(date) => handleInputChange(name, date)}
  //       />
  //     ) : options ? (
  //       <SelectComponent
  //         placeholder={`Select ${label}`}
  //         options={options}
  //         value={formValue[name] || ''}
  //         onValueChange={(value) => handleInputChange(name, value)}
  //       />
  //     ) : (
  //       <Input
  //         id={name}
  //         type={isFile ? "file" : type}
  //         value={formValue[name] || ''}
  //         onChange={(e) => 
  //           isFile 
  //             ? handleFileChange(e) 
  //             : name === 'telephone' 
  //             ? handleTelephoneChange(e) 
  //             : name === 'hn' 
  //             ? handleHNChange(e) 
  //             : handleInputChange(name, e.target.value)
  //         }
  //         accept={isFile ? "image/*" : undefined}
  //       />
  //     )}
  //     {errors[name] && <span className="error-text">{errors[name]}</span>}
  //     {isFile && selectedFile && <span className="file-name">Selected file: {selectedFile.name}</span>}
  //   </div>
  // );
  

  return (
    <div className="form-container">
      <h2>Add New Patient</h2>
      <Form onSubmit={handleSubmit} encType="multipart/form-data" >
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

    
