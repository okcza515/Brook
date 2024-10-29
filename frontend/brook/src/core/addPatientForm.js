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
  
    // ส่งคืนค่า defaultField ให้กับ AddPatientsForm
    getDefaultField() {
      return this.defaultField;
    }
    //   update value in fromvalue
    setFormValue(field, value) {
      this.formValue[field] = value;
    }
  
    getFormValue() {
      return this.formValue;
    }
  
    submitForm() {
      console.log("Submitted form: ", this.formValue);
    }
    // รีเซ็ตค่าในฟอร์มกลับไปยังค่าที่ตั้งไว้ใน defaultField
    resetForm() {
      this.formValue = { ...this.defaultField };
    }
  }
  
  export default addPatientForm;
  