export class PatientHandler {
    constructor() {
      this.defaultField = {
        hn: "",
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        gender: "",
        email: "",
        telephone: "",
        doctorId: "",
      };
      this.formValue = { ...this.defaultField };
      this.errors = {};
      this.selectedFile = null;
    }
  
    getDefaultField() {
      return this.defaultField;
    }
    
    setFormValue(field, value) {
      this.formValue = { ...this.formValue, [field]: value }; // Create a new object
  }
  
  
    getFormValue() {
      return this.formValue;
    }
    setSelectedFile(file) {
      this.selectedFile = file;
    }

    handleTelephoneChange(value) {
      // Validate telephone input to allow up to 10 digits
      if (/^\d{0,10}$/.test(value)) {
        this.setFormValue("telephone", value);
      }
    }

    validateForm() {
      let formErrors = {};
      let valid = true;

      if (!this.formValue.hn) {
          formErrors.hn = "required";
          valid = false;
      }
      if (!this.formValue.firstName) {
          formErrors.firstName = "required";
          valid = false;
      }
      if (!this.formValue.lastName) {
          formErrors.lastName = "required";
          valid = false;
      }
      if (!this.formValue.dateOfBirth) {
          formErrors.dateOfBirth = "required";
          valid = false;
      }
      if (!this.formValue.gender) {
          formErrors.gender = "required";
          valid = false;
      }
      if (!this.formValue.email) {
          formErrors.email = "required";
          valid = false;
      }
      if (!this.formValue.telephone) {
          formErrors.telephone = "required";
          valid = false;
      }
    //   if (!this.formValue.image) {
    //     formErrors.image = "required";
    //     valid = false;
    // }

      this.errors = formErrors;
      return valid;
  }
  
  submitForm() {
    console.log("Submitted form: ", this.formValue);
  }
    
  resetForm() {
      this.formValue = { ...this.defaultField };
    }
    
}



