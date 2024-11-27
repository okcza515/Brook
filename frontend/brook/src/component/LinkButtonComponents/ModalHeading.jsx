import React from 'react';
import "./styles/ModalHeading.css";

const ModalHeading = () => {
  return (
    <>
      <div className="modal-heading-title-container">
        <h2 className="modal-heading-title">Shareable Report Link</h2>
      </div>
      <div className="modal-heading-description-container">
        <p className="modal-heading-description">
          Anyone with this link can track the case progress
        </p>
      </div>
    </>
  );
};

export default ModalHeading;
