// export class PatientHandler {
//   constructor(rootURL) {
//     this.rootURL = rootURL;
//     this.defaultField = {
//       hn: "",
//       firstname: "",
//       lastname: "",
//       telephone: "",
//       gender: "",
//       email: "",
//       image: "",
//     };
//     this.formValue = { ...this.defaultField };
//     this.errors = {};
//     this.selectedFile = null;
//   }

//   getDefaultField() {
//     return this.defaultField;
//   }

//   setFormValue(field, value) {
//     this.formValue = { ...this.formValue, [field]: value };
//     this.validateField(field); // Validate the field whenever it's updated
//   }

//   getFormValue() {
//     return this.formValue;
//   }

//   setSelectedFile(file) {
//     this.selectedFile = file;
//   }

//   validateField(field) {
//     switch (field) {
//       case 'hn':
//         if (!/^\d{7}$/.test(this.formValue.hn)) { // ตรวจสอบว่ามี 7 ตัว
//           this.errors.hn = 'Hospital Number must be exactly 7 digits.';
//         } else if (this.formValue.hn.length > 7) { // ป้องกันไม่ให้เกิน 7 ตัว
//           this.errors.hn = 'Hospital Number ca5nnot exceed 7 digits.';
//         } else {
//           delete this.errors.hn;
//         }
//         break;
//       case 'firstname':
//         if (this.formValue.firstname && !/^[a-zA-Zก-์]+$/.test(this.formValue.firstname)) {
//           this.errors.firstname = 'Name must only contain letters (English or Thai)';
//         } else {
//           delete this.errors.firstname;
//         }
//         break;
//       case 'lastname':
//         if (this.formValue.lastname && !/^[a-zA-Zก-์]+$/.test(this.formValue.lastname)) {
//           this.errors.lastname = 'Surname must only contain letters (English or Thai)';
//         } else {
//           delete this.errors.lastname;
//         }
//         break;
//       case 'telephone':
//         if (this.formValue.telephone && !/^\d{10}$/.test(this.formValue.telephone)) {
//           this.errors.telephone = 'Telephone number must be 10 digits';
//         } else {
//           delete this.errors.telephone;
//         }
//         break;
//       case 'email': // Email validation
//         if (this.formValue.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.formValue.email)) {
//           this.errors.email = 'Invalid email format';
//         } else {
//           delete this.errors.email;
//         }
//         break;
//       case 'image':  // Additional validation for image file type (if needed)
//         if (this.selectedFile && !['image/jpeg', 'image/png','imagejpg'].includes(this.selectedFile.type)) {
//           this.errors.image = 'Please upload a valid image file (JPEG/PNG/JPG) not exceed 5MB';
//         } else {
//           delete this.errors.image;
//         }
//         break;
//       default:
//         delete this.errors[field];
//         break;
//     }
//   }


//   validateForm() {
//     this.errors = {};

//     const fieldsToValidate = ['hn', 'firstname', 'lastname', 'telephone', 'gender', 'dateOfBirth'];

//     fieldsToValidate.forEach(field => {
//       if (!this.formValue[field]) {
//         this.errors[field] = `${field} is required`;
//       }
//     });

//     return Object.keys(this.errors).length === 0;
//   }


//   createFormData() {
//     const formData = new FormData();
//     const formattedDateOfBirth = this.formValue.dateOfBirth ? new Date(this.formValue.dateOfBirth).toISOString().split('T')[0] : new Date();

//     if (formattedDateOfBirth) {
//       this.formValue.dateOfBirth = formattedDateOfBirth;
//     }

//     Object.entries(this.formValue).forEach(([key, value]) => {
//       formData.append(key, value);
//     });

//     if (this.selectedFile) {
//       formData.append('image', this.selectedFile);
//     } else {
//       this.errors.image = 'No image file selected';
//     }
//     formData.forEach((value, key) => {
//       console.log(key, value);
//     });

//     return formData;
   

//   }

//   submitForm() {
//     if (this.validateForm()) {
//       const formData = this.createFormData();
//       return formData;
//     } else {
//       return { errors: this.errors };
//     }
//   }

//   async submitToAPI() {
//     const formData = this.submitForm();
//     if (formData.errors) {
//       return { success: false, errors: formData.errors };
//     }
//     console.log(this.rootURL)
//     try {
//       const response = await fetch(`${this.rootURL}/addPatient`, {
//         method: "POST",
//         body: formData,
//       });

//       const result = await response.json();

//       if (response.ok) {
//         return { success: true, data: result };
//       } else {
//         return { success: false, errors: result.error || { general: "Unknown error" } };
//       }
//     } catch (error) {
//       console.error("API Error:", error);
//       return { success: false, errors: { general: "Network error. Please try again later." } };
//     }
//   }

//   async fetchPatients () {
//     try {
//       const response = await fetch(`${this.rootURL}/getPatient`); // ใช้ API Path จาก env
//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }
//       const data = await response.json(); // แปลงข้อมูล JSON จาก response
//       // console.log(data);
//       if (data.isSuccess) {
//         setPatients(data.data); // เก็บข้อมูลจาก result.data ลงใน state
//       } else {
//         console.error("Failed to fetch patients:", data);
//       }
//       // setPatients(data); // เก็บข้อมูลลงใน state
//     } catch (error) {
//       console.error("Error fetching patients:", error);
//     }

//   resetForm() {
//     this.formValue = { ...this.defaultField };
//     this.errors = {};
//     this.selectedFile = null;
//   }
// }
export class PatientHandler {
  constructor(rootURL) {
    this.rootURL = rootURL;
    this.defaultField = {
      hn: "",
      firstname: "",
      lastname: "",
      telephone: "",
      gender: "",
      email: "",
      dateOfBirth: "",
      image: "",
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
    this.validateField('image'); // Validate image whenever it is set
  }

  validateField(field) {
    switch (field) {
      case "hn":
        if (!/^\d{7}$/.test(this.formValue.hn)) {
          this.errors.hn = "Hospital Number must be exactly 7 digits.";
        } else {
          delete this.errors.hn;
        }
        break;
      case "firstname":
        if (this.formValue.firstname && !/^[a-zA-Zก-์]+$/.test(this.formValue.firstname)) {
          this.errors.firstname = "Name must only contain letters (English or Thai).";
        } else {
          delete this.errors.firstname;
        }
        break;
      case "lastname":
        if (this.formValue.lastname && !/^[a-zA-Zก-์]+$/.test(this.formValue.lastname)) {
          this.errors.lastname = "Surname must only contain letters (English or Thai).";
        } else {
          delete this.errors.lastname;
        }
        break;
      case "telephone":
        if (this.formValue.telephone && !/^\d{10}$/.test(this.formValue.telephone)) {
          this.errors.telephone = "Telephone number must be 10 digits.";
        } else {
          delete this.errors.telephone;
        }
        break;
      case "email":
        if (this.formValue.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.formValue.email)) {
          this.errors.email = "Invalid email format.";
        } else {
          delete this.errors.email;
        }
        break;
      case "image":
        if (this.selectedFile) {
          if (!["image/jpeg", "image/png", "image/jpg"].includes(this.selectedFile.type)) {
            this.errors.image = "Please upload a valid image file (JPEG/PNG/JPG).";
          } else if (this.selectedFile.size > 5 * 1024 * 1024) {
            this.errors.image = "Image size must not exceed 5MB.";
          } else {
            delete this.errors.image;
          }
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

    const fieldsToValidate = ["hn", "firstname", "lastname", "telephone", "gender", "dateOfBirth"];

    fieldsToValidate.forEach((field) => {
      if (!this.formValue[field]) {
        this.errors[field] = `${field} is required.`;
      }
    });

    return Object.keys(this.errors).length === 0;
  }

  createFormData() {
    const formData = new FormData();
    const formattedDateOfBirth = this.formValue.dateOfBirth
      ? new Date(this.formValue.dateOfBirth).toISOString().split("T")[0]
      : "";

    if (formattedDateOfBirth) {
      this.formValue.dateOfBirth = formattedDateOfBirth;
    }

    Object.entries(this.formValue).forEach(([key, value]) => {
      formData.append(key, value);
    });

    if (this.selectedFile) {
      formData.append("image", this.selectedFile);
    } else {
      this.errors.image = "No image file selected.";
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

  async submitToAPI() {
    const formData = this.submitForm();
    if (formData.errors) {
      return { success: false, errors: formData.errors };
    }

    try {
      const response = await fetch(`${this.rootURL}/addPatient`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        return { success: true, data: result };
      } else {
        return { success: false, errors: result.error || { general: "Unknown error." } };
      }
    } catch (error) {
      console.error("API Error:", error);
      return { success: false, errors: { general: "Network error. Please try again later." } };
    }
  }

  async getAllPatient() {
    try {
        const response = await fetch(`${this.rootURL}/getPatient`);
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Error fetching cases");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching cases:", error);
        throw error;
    }
}

async getPatientByPatientId(patientId) {
  try {
    const response = await fetch(`${this.rootURL}/patient/getPatientByPatientId`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ patientId }),
    });
    if (!response.ok) {
      console.log(response.error)
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching patient data:', error);
  }
}

  resetForm() {
    this.formValue = { ...this.defaultField };
    this.errors = {};
    this.selectedFile = null;
  }
}
