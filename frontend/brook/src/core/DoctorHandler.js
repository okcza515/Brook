class DoctorFormHandler {
  constructor() {
    this.defaultField = {
      medicalLicense: "",
      hospital: "",
      specializeId: "",
      firstName: "",
      lastName: "",
      email: "",
      username: "",
      role: "DOCTOR"
    };
    this.formValue = { ...this.defaultField };
    this.errors = {};
  }

  getDefaultField() {
    return this.defaultField;
  }

  setFormValue(field, value) {
    this.formValue[field] = value;
    if (this.errors[field]) {
      delete this.errors[field];
    }
  }

  getFormValue() {
    return this.formValue;
  }

  validateField(field) {
    switch (field) {
      case 'medicalLicense':
        if (!this.formValue.medicalLicense) {
          this.errors.medicalLicense = 'Medical license is required';
        }
        break;
      case 'specializeId':
        if (!this.formValue.specializeId) {
          this.errors.specializeId = 'Specialization ID is required';
        }
        break;
      default:
        break;
    }
  }

  validateForm() {
    this.errors = {};
    Object.keys(this.defaultField).forEach(field => {
      this.validateField(field);
    });
    return Object.keys(this.errors).length === 0;
  }

  getErrors() {
    return this.errors;
  }

  transformForSubmission() {
    return {
      medicalLicense: this.formValue.medicalLicense,
      hospital: this.formValue.hospital || null,
      specializeId: Number(this.formValue.specializeId)
    };
  }

  resetForm() {
    this.formValue = { ...this.defaultField };
    this.errors = {};
  }
}

export default DoctorFormHandler;