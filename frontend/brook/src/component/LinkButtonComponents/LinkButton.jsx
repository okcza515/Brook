import React, { useState } from 'react';
import LinkModal from './LinkModal';
import "./styles/LinkButton.css";

const LinkButton = () => {
  const [showModal, setShowModal] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);

  const handleGenerateClick = () => {
    setIsGenerated(true);
  };

  const handleViewClick = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <button
        onClick={isGenerated ? handleViewClick : handleGenerateClick}
        className="link-button"
      >
        {isGenerated ? 'View Link' : 'Generate Link'}
      </button>

      {showModal && <LinkModal onClose={closeModal} />}
    </>
  );
};

export default LinkButton;
