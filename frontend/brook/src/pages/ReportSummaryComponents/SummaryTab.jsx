import React from 'react';
import ReusableTable from './ReusableTable';


const SummaryTab = () => {
  const tableData = [
    {
      task: "Discuss the patient's goals and expectations",
      assignee: "John Hill",
      taskCreated: "May 07, 2023",
      deadline: "May 23, 2024",
      priority: "High",
      status: "Completed",
      notes: "",
    },
    {
      task: "Assess medical history and suitability for surgery",
      assignee: "Ashley Adams",
      taskCreated: "Jan 15, 2020",
      deadline: "Feb 23, 2021",
      priority: "High",
      status: "In Progress",
      notes: "",
    },

    {
      task: "Evaluate facial structure and proportions",
      assignee: "John Hill",
      taskCreated: "May 07, 2023",
      deadline: "May 23, 2024",
      priority: "High",
      status: "In Progress",
      notes: "",
    },
    {
      task: "Perform imaging (e.g., X-rays, CT scans) for surgical planning",
      assignee: "Ashley Adams",
      taskCreated: "Jan 15, 2020",
      deadline: "Feb 23, 2021",
      priority: "High",
      status: "Assigned",
      notes: "",
    },

    {
      task: "Choose the appropriate implant material and shape",
      assignee: "John Hill",
      taskCreated: "May 07, 2023",
      deadline: "May 23, 2024",
      priority: "High",
      status: "In Progress",
      notes: "",
    },
    {
      task: "Ensure proper fit with the patient's anatomy",
      assignee: "Ashley Adams",
      taskCreated: "Jan 15, 2020",
      deadline: "Feb 23, 2021",
      priority: "Moderate",
      status: "Assigned",
      notes: "",
    },

    {
      task: "Advise on medications, fasting requirements, and lifestyle changes (e.g., smoking cessation)",
      assignee: "John Hill",
      taskCreated: "May 07, 2023",
      deadline: "May 23, 2024",
      priority: "Low",
      status: "Assigned",
      notes: "",
    },
    {
      task: "Conduct routine lab tests if needed",
      assignee: "Ashley Adams",
      taskCreated: "Jan 15, 2020",
      deadline: "Feb 23, 2021",
      priority: "Low",
      status: "Assigned",
      notes: "",
    },
  ];

  return (
    <>
      <h3 className="section-title">Track Case Progress - Mandible Correction</h3>
      <h3 className="section-subtitle">Phase - Preoperative Phase</h3>
      <h3 className="section-phase-title">1.1 Consultation and Planning</h3>

      <div>
        <h3 className="section-phase-list">1.1.1 Patient Consultation</h3>
        <ReusableTable className="section-phase-list-row" rows={tableData.slice(0, 2)} /> {/* First 2 rows */}
      </div>

      <div>
        <h3 className="section-phase-list">1.1.2 Physical Examination and Imaging</h3>
        <ReusableTable className="section-phase-list-row" rows={tableData.slice(2, 4)} /> {/* Rows 3 and 4 */}
      </div>

      <div>
        <h3 className="section-phase-list">1.1.3 Selection of Implants</h3>
        <ReusableTable className="section-phase-list-row" rows={tableData.slice(4, 6)} /> {/* Rows 5 and 6 */}
      </div>

      <div>
        <h3 className="section-phase-list">1.1.4 Preoperative Instructions</h3>
        <ReusableTable className="section-phase-list-row" rows={tableData.slice(6, 8)} /> {/* Rows 7 and 8 */}
      </div>

    </>
  );
};

export default SummaryTab;
