import React from 'react';

const ModalFooter = ({ closeModal }) => {
  return (
    <div className="modal-footer-container">
      <button onClick={closeModal} className="modal-footer-button cancel-button">
        Cancel
      </button>

      <button onClick={closeModal} className="modal-footer-button done-button">
        Done
      </button>
    </div>
  );
};

export default ModalFooter;
