import React from 'react';
import ReportHeading from './ReportHeading';
import PatientProfile from './PatientProfile';
import { ReportTabs } from './ReportTabs';
import "./ReportSummary.css"

const ReportSummary = () => {
  return (
    <div className='body'>
      <div className="report-container">
          <ReportHeading />

          {/* Patient Info and Case Summary */}
          <div className="report-flex-container">
              <PatientProfile />
              
              <div className="report-details-container">
                  <div className="report-tabs-container">         
                      <ReportTabs />
                  </div> 
              </div>
          </div>
      </div>
    </div>
  );
}

export default ReportSummary;
