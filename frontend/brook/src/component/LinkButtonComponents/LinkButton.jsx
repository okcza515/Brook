import React, { useState } from 'react';
import LinkModal from './LinkModal';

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
      <div
        onClick={isGenerated ? handleViewClick : handleGenerateClick}
        className="link-button"
      >
        <img
          src={isGenerated ? '/view-link.png' : '/generate-link.png'}
          alt="toggle-image"
          className="link-button-image"
        />
      </div>

      {showModal && <LinkModal onClose={closeModal} />}
    </>
  );
};

export default LinkButton;
