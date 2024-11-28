import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ReportSummaryComponent = ({ caseId }) => {
  const [reportData, setReportData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReportData = async () => {
      try {
        const response = await axios.get(`/generate-report/${caseId}`);
        setReportData(response.data.report_data);
      } catch (error) {
        setError("Failed to fetch report data");
        console.error(error);
      }
    };

    if (caseId) {
      fetchReportData();
    }
  }, [caseId]);

  if (error) {
    return <div>{error}</div>;
  }

  if (!reportData) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h3>Report Summary</h3>
      <div>
        <h4>Case Information</h4>
        <p><strong>Case ID:</strong> {reportData.case.id}</p>
        <p><strong>Description:</strong> {reportData.case.description}</p>
        <p><strong>Status:</strong> {reportData.case.status}</p>
      </div>

      <div>
        <h4>Patient Information</h4>
        <p><strong>Name:</strong> {reportData.patient.name}</p>
        <p><strong>Date of Birth:</strong> {reportData.patient.dob}</p>
        <p><strong>Contact:</strong> {reportData.patient.contact}</p>
      </div>

      <div>
        <h4>Phases</h4>
        <ul>
          {reportData.phases.map(phase => (
            <li key={phase.phase_id}>{phase.name}</li>
          ))}
        </ul>
      </div>

      <div>
        <h4>Tasks</h4>
        <ul>
          {reportData.tasks.map(task => (
            <li key={task.task_id}>{task.task_name}</li>
          ))}
        </ul>
      </div>

      <div>
        <a href={reportData.report_link} target="_blank" rel="noopener noreferrer">Download Report</a>
      </div>
    </div>
  );
};

export default ReportSummaryComponent;
