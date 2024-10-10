import React, { useRef } from "react";
import Button from "../component/reusable/Button"; // Your reusable Button component


export function UploadPage() {
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const files = event.target.files;
    if (files.length) {
      console.log("Selected files: ", files);
      // Add logic to process the uploaded files (STL, NIFTI, DICOM)
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div>
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        accept=".stl,.nii,.dcm"
        onChange={handleFileUpload}
        multiple // If you want to allow selecting multiple files
      />
      <Button onClick={triggerFileInput} leftElement={<span>📁</span>}>
        Upload Files
      </Button>
    </div>
  );
};

