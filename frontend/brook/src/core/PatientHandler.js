export class PatientHandler {
  constructor() {
    this.defaultField = {
      hn: "",          
      firstname: "",   
      lastname: "",    
      telephone: "",   
      gender: "",      
      email: "",       
      image:"",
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

  validateField(field) {
    switch (field) {
      case 'hn': 
        if (this.formValue.hn && !/^\d+$/.test(this.formValue.hn)) {
          this.errors.hn = 'Hospital number must be numbers only';
        } else {
          delete this.errors.hn;
        }
        break;
      case 'firstname': 
        if (this.formValue.firstname && !/^[a-zA-Zก-์]+$/.test(this.formValue.firstname)) {
          this.errors.firstname = 'Name must only contain letters (English or Thai)';
        } else {
          delete this.errors.firstname;
        }
        break;
      case 'lastname': 
        if (this.formValue.lastname && !/^[a-zA-Zก-์]+$/.test(this.formValue.lastname)) {
          this.errors.lastname = 'Surname must only contain letters (English or Thai)';
        } else {
          delete this.errors.lastname;
        }
        break;
      case 'telephone': 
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
        case 'image':  // Additional validation for image file type (if needed)
      if (this.selectedFile && !['image/jpeg', 'image/png'].includes(this.selectedFile.type)) {
        this.errors.image = 'Please upload a valid image file (JPEG/PNG) not exceed 5MB';
      } else {
        delete this.errors.image;
      }
      break;
      default:
        delete this.errors[field];
        break;
    }
  }

  
  validateForm() {
    this.errors = {}; 
    
    const fieldsToValidate = ['hn', 'firstname', 'lastname', 'telephone', 'gender','dateOfBirth'];
    
    fieldsToValidate.forEach(field => {
      if (!this.formValue[field]) {
        this.errors[field] = `${field} is required`;
      }
    });

    return Object.keys(this.errors).length === 0; 
  }
    // ฟังก์ชันสร้าง FormData สำหรับการส่งข้อมูล
    createFormData() {
      const formData = new FormData();
      const formattedDateOfBirth = this.formValue.dateOfBirth ? new Date(this.formValue.dateOfBirth).toLocaleDateString('en-GB') : '';

      if (formattedDateOfBirth) {
        this.formValue.dateOfBirth = formattedDateOfBirth;
      }
    
      Object.entries(this.formValue).forEach(([key, value]) => {
        formData.append(key, value);
      });
    
      if (this.selectedFile) {
        formData.append('image', this.selectedFile);
      } else {
        this.errors.image = 'No image file selected';
      }
    
      return formData;
      
    }

  submitForm() {
    if (this.validateForm()) { 
      const formData = this.createFormData();
      return formData;
    } else {
      return { errors: this.errors };
    }
  }

  resetForm() {
    this.formValue = { ...this.defaultField };
    this.errors = {};
    this.selectedFile = null;
  }
}