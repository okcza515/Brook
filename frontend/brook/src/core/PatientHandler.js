export class PatientHandler {
  constructor() {
    this.defaultField = {
      hn: "",
      firstname: "",
      lastname: "",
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

    // ใช้ for loop เพื่อลดความซ้ำซ้อน
    Object.keys(this.formValue).forEach((key) => {
      if (!this.formValue[key] && key !== 'image') { // ไม่ต้องเช็ค image
        formErrors[key] = "required";
        valid = false;
      }
    });

    this.errors = formErrors; // เก็บข้อผิดพลาดใน errors
    return valid;
  }

  submitForm() {
    console.log("Submitted form: ", this.formValue);
  }

  resetForm() {
    this.formValue = { ...this.defaultField };
  }
}
