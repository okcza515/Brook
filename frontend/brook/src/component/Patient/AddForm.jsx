import React, { useState, useCallback } from 'react';
import Button from "../reusable/Button";
import { Input } from "../reusable/Input";
import SelectComponent from "../reusable/Select";
import Form from "../reusable/Form";
import '../../styles/patientForm.css';
import '../Patient/Popup.css';
import config from '../../config'; 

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

  // const handleFileChange = (e) => {
  //   const file = e.target.files[0];
  //   setSelectedFile(file);
  //   patientsForm.setSelectedFile(file);
  // };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    patientsForm.setSelectedFile(file); // ส่งไฟล์ไปให้ PatientHandler
    setErrors(patientsForm.errors); // อัปเดต errors จากการตรวจสอบไฟล์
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
  
    const formDataResponse = patientsForm.submitForm();
    
    if (formDataResponse.errors) {
      
      setIsSubmitting(false);// If errors are returned, set them in the state
      setErrors(formDataResponse.errors);
    } else {
      console.log("Form submitted successfully");
      resetForm();
      setShowPopup(true);
    }
  };
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     setErrors({});

//     const formData = new FormData();

//     // เพิ่มข้อมูลจากฟอร์ม
//     Object.keys(formValue).forEach(key => {
//         formData.append(key, formValue[key]);
//     });

//     // เพิ่มไฟล์รูปภาพ
//     if (selectedFile) {
//         formData.append('image', selectedFile);
//     }

//     try {
//         const response = await fetch(`${config.API_BASE_URL}/patients`, {
//             method: 'POST',
//             body: formData, // ส่ง FormData ที่มีทั้งข้อมูลและไฟล์
//         });

//         if (!response.ok) {
//             throw new Error("Failed to submit the form");
//         }

//         console.log("Form submitted successfully");
//         resetForm();
//         setShowPopup(true);
//     } catch (error) {
//         console.error("Error submitting the form:", error);
//         setIsSubmitting(false);
//     }
// };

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
