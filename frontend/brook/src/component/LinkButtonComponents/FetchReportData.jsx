import React, { useState } from "react";
import axios from "axios";

const LinkButtonComponent = ({ caseId, onGenerateLink }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [reportLink, setReportLink] = useState(null);

  const handleGenerateLink = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/generate-report/${caseId}`);
      setReportLink(response.data.report_link);
      onGenerateLink(response.data.report_link); // Pass the link to the parent component
    } catch (err) {
      setError("Failed to generate report.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={handleGenerateLink} disabled={loading}>
        {loading ? "Generating..." : "Generate Report"}
      </button>
      {error && <div>{error}</div>}
      {reportLink && <div>Report generated! <a href={reportLink} target="_blank" rel="noopener noreferrer">View Report</a></div>}
    </div>
  );
};

export default LinkButtonComponent;
