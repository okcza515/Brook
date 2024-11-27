import React, { useState } from "react";
import Button from "../reusable/Button";
import { deleteDoctor } from "../../doctorApi";
import DeleteConfirmation from "./DeleteConfirmation";
import styles from "./DoctorForm.module.css";

/**
 * DeleteDoctor component renders action buttons for a doctor record.
 *
 * @param {Object} props - Props for the DeleteDoctor component.
 * @param {Object} props.doctor - The doctor object containing id and name.
 * @param {Function} props.onEdit - Function to handle edit action.
 * @param {Function} props.onDeleted - Function to call after successful deletion.
 * @returns {JSX.Element} The rendered DeleteDoctor component.
 */
const DeleteDoctor = ({ doctor, onEdit, onDeleted }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      const response = await deleteDoctor(doctor.id);
      
      if (response.isSuccess) {
        onDeleted?.();
      } else {
        // Handle error case
        console.error('Failed to delete doctor:', response.message);
      }
    } catch (error) {
      console.error('Error deleting doctor:', error);
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  return (
    <div>
      <Button
        type="button"
        onClick={() => onEdit(doctor)}
        className={styles.editButton}
      >
        Edit
      </Button>
      <Button
        type="button"
        onClick={() => setShowDeleteConfirm(true)}
        disabled={isDeleting}
      >
        {isDeleting ? 'Deleting...' : 'Delete'}
      </Button>

      {showDeleteConfirm && (
        <DeleteConfirmation
          doctorName={`${doctor.firstName} ${doctor.lastName}`}
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteConfirm(false)}
        />
      )}
    </div>
  );
};

export default DeleteDoctor;