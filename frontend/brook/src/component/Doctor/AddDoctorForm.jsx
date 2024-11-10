import React, { useState, useCallback } from 'react';
import DoctorFormHandler from '../../core/DoctorHandler';
import Button from "../reusable/Button";
import { Input } from "../reusable/Input";
import styles from './DoctorForm.module.css';

const AddDoctorForm = ({ application }) => {
  const [formHandler] = useState(() => new DoctorFormHandler());
  const [formValues, setFormValues] = useState(formHandler.getFormValue());
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const handleInputChange = useCallback((field, value) => {
    formHandler.setFormValue(field, value);
    formHandler.validateField(field);
    setFormValues({...formHandler.getFormValue()});
    setErrors({...formHandler.getErrors()});
  }, [formHandler]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    try {
      if (formHandler.validateForm()) {
        const transformedData = formHandler.transformForSubmission();
        console.log('Submitting:', transformedData);
        formHandler.resetForm();
        setFormValues({...formHandler.getFormValue()});
        setErrors({});
      } else {
        setErrors({...formHandler.getErrors()});
      }
    } catch (err) {
      setSubmitError(err.message || 'An error occurred while submitting the form');
    }
  };

  const handleReset = () => {
    formHandler.resetForm();
    setFormValues({...formHandler.getFormValue()});
    setErrors({});
    setSubmitError('');
  };

  const renderFormField = (name, label, type = "text", disabled = false) => (
    <div className={styles['form-group']}>
      <label htmlFor={name}>{label}</label>
      <Input
        id={name}
        type={type}
        value={formValues[name] || ''}
        onChange={(e) => handleInputChange(name, e.target.value)}
        disabled={disabled}
        className={styles.input}
      />
      {errors[name] && <span className={styles['error-text']}>{errors[name]}</span>}
    </div>
  );

  return (
    <div className={styles['form-container']}>
      <h2>Add New Doctor</h2>
      <form onSubmit={handleSubmit}>
        {renderFormField('firstName', 'First Name')}
        {renderFormField('lastName', 'Last Name')}
        {renderFormField('username', 'Username')}
        {renderFormField('email', 'Email', 'email')}
        {renderFormField('medicalLicense', 'Medical License')}
        {renderFormField('hospital', 'Hospital')}
        {renderFormField('specializeId', 'Specialization ID', 'number')}
        {renderFormField('role', 'Role', 'text', true)}

        {submitError && (
          <div className={styles['error-text']}>{submitError}</div>
        )}

        <div className={styles['submit-button-container']}>
          <Button 
            type="submit"
            className={styles['button-primary']}
          >
            Submit
          </Button>
          <Button 
            type="button"
            variant="secondary"
            onClick={handleReset}
            className={styles['button-secondary']}
          >
            Reset
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddDoctorForm;