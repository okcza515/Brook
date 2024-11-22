import React from 'react';

const ReportHeading = () => {
  return (
    /* Header */
    <div className="report-heading">

      <div>
        <h1 className="report-title">CASE #34564 Progress Report</h1>
        <div className="report-date">
          <p>Generated on 15 November 2024</p>
          <p>Last Updated on 15 November 2024</p>
        </div>
      </div>

      <div className='report-icons'>
        <img src='print.png' width={50} height={50} alt='print report' className='icon'/>
        <img src='download.png' width={50} height={50} alt='downloading report' className='icon'/>
      </div>
        

    </div>
  );
}

export default ReportHeading;
