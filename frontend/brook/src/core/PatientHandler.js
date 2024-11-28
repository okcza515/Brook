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
    this.validateField(field);
  }

  getFormValue() {
    return this.formValue;
  }

  setSelectedFile(file) {
    this.selectedFile = file;
    this.validateField('image');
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

    const fieldsToValidate = ["hn", "firstname", "lastname", "telephone", "dateOfBirth","gender"];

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
  async deletePatientByHN(hn) {
    try {
        const response = await fetch(`${this.rootURL}/deletePatientByHN`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ hn }), 
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Error deleting patient");
        }

        return { success: true, message: result.message };
    } catch (error) {
        console.error("Error deleting patient:", error);
        return { success: false, message: error.message };
    }
}

  async editPatientByHN(hn) {
    try {
			const response = await fetch(`${this.rootURL}/editPatientByHN`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(hn),
				credentials: "include",
			});

      const result = await response.json();

			if (!response.ok) {
				throw new Error(result.message || "Error editing patient");
			}
			return { success: true, message: result.message };
		} catch (error) {
			console.error("Error editing patient:", error);
			return { success: false, message: error.message };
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
