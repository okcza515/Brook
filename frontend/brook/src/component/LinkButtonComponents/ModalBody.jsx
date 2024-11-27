import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLink } from '@fortawesome/free-solid-svg-icons';
import "./styles/ModalBody.css";

const ModalBody = ({ reportUrl, copyToClipboard }) => {
  return (
    <div className="modal-body-container">
      <div className="modal-body-input-container">
        <input
          type="text"
          value={reportUrl}
          readOnly
          className="modal-body-input"
        />
        <button onClick={copyToClipboard} className="modal-body-copy-button">
          <FontAwesomeIcon className="link-icon" icon={faLink} />
          Copy link
        </button>
      </div>
    </div>
  );
};

export default ModalBody;