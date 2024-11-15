import React from 'react';
import '../../styles/patientForm.css';

const Form = ({ children, onSubmit, className }) => {
  // สร้างกลุ่ม form-group สำหรับทุกสอง children ต่อเนื่อง (label + input)
  const formGroups = [];
  for (let i = 0; i < React.Children.count(children); i += 2) {
    formGroups.push(
      <div className="form-group" key={i}>
        {children[i]}
        {children[i + 1]}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={className}>
      {formGroups}
    </form>
  );
};

export default Form;
