import React, { useState, useEffect } from 'react';
import ModalHeading from './ModalHeading';
import ModalBody from './ModalBody';
import ModalFooter from './ModalFooter';
import LinkNotify from './LinkNotify';

const LinkModal = ({onClose}) => {
  const [showCopiedNotification, setShowCopiedNotification] = useState(false);
  const [reportUrl, setReportUrl] = useState('');

  useEffect(() => {
    setReportUrl(`${window.location.origin}/Report`);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(reportUrl);
    setShowCopiedNotification(true);

    setTimeout(() => {
      setShowCopiedNotification(false);
    }, 2000);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <ModalHeading />
        <ModalBody reportUrl={reportUrl} copyToClipboard={copyToClipboard} />
        <ModalFooter closeModal={onClose} />
      </div>

      {showCopiedNotification && <LinkNotify />}
    </div>
  );
};

export default LinkModal;
