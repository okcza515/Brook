import React from "react";
import Button from "../reusable/Button";
import styles from "./DoctorForm.module.css";

/**
 * DeleteConfirmation component renders a confirmation dialog for doctor deletion.
 *
 * @param {Object} props - Props for the DeleteConfirmation component.
 * @param {Function} props.onConfirm - Function to call when deletion is confirmed.
 * @param {Function} props.onCancel - Function to call when deletion is cancelled.
 * @param {string} props.doctorName - Name of the doctor to be deleted.
 * @returns {JSX.Element} The rendered DeleteConfirmation component.
 */
const DeleteConfirmation = ({ onConfirm, onCancel, doctorName }) => {
  return (
    <div>
      <h3>Confirm Delete</h3>
      <p>Are you sure you want to delete doctor {doctorName}?</p>
      <p>This action cannot be undone.</p>
      <div>
        <Button 
          type="button" 
          onClick={onCancel}
          className={styles.cancelButton}
        >
          Cancel
        </Button>
        <Button 
          type="button" 
          onClick={onConfirm}
          className={styles.deleteButton}
        >
          Delete
        </Button>
      </div>
    </div>
  );
};

export default DeleteConfirmation;