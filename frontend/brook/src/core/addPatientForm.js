class addPatientForm {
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
    }
  
    getDefaultField() {
      return this.defaultField;
    }
    
    setFormValue(field, value) {
      this.formValue[field] = value;
    }
  
    getFormValue() {
      return this.formValue;
    }
  
    submitForm() {
      console.log("Submitted form: ", this.formValue);
    }
    
    resetForm() {
      this.formValue = { ...this.defaultField };
    }
  }
  
  export default addPatientForm;
  