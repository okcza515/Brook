export class PatientHandler {
  constructor() {
    this.defaultField = {
      hn: "",          // Hospital number
      firstname: "",   // Name
      lastname: "",    // Surname
      telephone: "",   // Telephone number
      gender: "",      // Gender
      email: "",       // Email field
      imge:"",
    };
    this.formValue = { ...this.defaultField };
    this.errors = {};
    this.selectedFile = null;
  }

  getDefaultField() {
    return this.defaultField;
  }

  setFormValue(field, value) {
    this.formValue = { ...this.formValue, [field]: value };
    this.validateField(field); // Validate the field whenever it's updated
  }

  getFormValue() {
    return this.formValue;
  }

  setSelectedFile(file) {
    this.selectedFile = file;
  }

  // ตรวจสอบความถูกต้องของข้อมูล (ไม่เช็คการกรอกข้อมูล)
  validateField(field) {
    switch (field) {
      case 'hn': // Hospital number validation (only numbers)
        if (this.formValue.hn && !/^\d+$/.test(this.formValue.hn)) {
          this.errors.hn = 'Hospital number must be numbers only';
        } else {
          delete this.errors.hn;
        }
        break;
      case 'firstname': // Name validation (supports both Thai and English)
        if (this.formValue.firstname && !/^[a-zA-Zก-์]+$/.test(this.formValue.firstname)) {
          this.errors.firstname = 'Name must only contain letters (English or Thai)';
        } else {
          delete this.errors.firstname;
        }
        break;
      case 'lastname': // Surname validation (supports both Thai and English)
        if (this.formValue.lastname && !/^[a-zA-Zก-์]+$/.test(this.formValue.lastname)) {
          this.errors.lastname = 'Surname must only contain letters (English or Thai)';
        } else {
          delete this.errors.lastname;
        }
        break;
      case 'telephone': // Telephone number validation
        if (this.formValue.telephone && !/^\d{10}$/.test(this.formValue.telephone)) {
          this.errors.telephone = 'Telephone number must be 10 digits';
        } else {
          delete this.errors.telephone;
        }
        break;
      case 'email': // Email validation
        if (this.formValue.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.formValue.email)) {
          this.errors.email = 'Invalid email format';
        } else {
          delete this.errors.email;
        }
        break;
      default:
        delete this.errors[field];
        break;
    }
  }

  // ตรวจสอบฟอร์มทั้งหมด
  validateForm() {
    this.errors = {}; // Clear errors before validating
    // กำหนดฟิลด์ที่ต้องการตรวจสอบว่ามีการกรอกหรือไม่
    const fieldsToValidate = ['hn', 'firstname', 'lastname', 'telephone', 'gender'];
    
    fieldsToValidate.forEach(field => {
      if (!this.formValue[field]) {
        this.errors[field] = `${field} is required`; // แจ้งเตือนถ้าฟิลด์นั้นไม่กรอก
      }
    });

    return Object.keys(this.errors).length === 0; // คืนค่า true ถ้าไม่มี error
  }

  submitForm() {
    if (this.validateForm()) { // Validate the form before submitting
      console.log("Submitted form: ", this.formValue);
      // Perform the form submission, e.g., send to backend
    } else {
      console.log("Form has errors: ", this.errors); // Show errors if the form is not valid
    }
  }

  resetForm() {
    this.formValue = { ...this.defaultField };
  }
}
