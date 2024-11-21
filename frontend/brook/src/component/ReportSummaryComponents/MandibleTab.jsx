import React from 'react';
import "./MandibleTab.css";

const MandibleTab = () => {
  return (
    <div className="table-container">
      <table className="mandible-table">
        <thead>
          <tr className="table-header">
            <th className="table-cell">File Name</th>
            <th className="table-cell">File Type</th>
            <th className="table-cell">Date Uploaded</th>
            <th className="table-cell"></th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="table-cell-row">CT_Scan_JohnDoe.STL</td>
            <td className="table-cell-row">CT Scan</td>
            <td className="table-cell-row">Nov 12, 2024</td>

            <td className="table-cell-row">
              <a href="/" className="download-link">
                <img src='download-mandible.png' width={30} height={30} alt='downloading mandible' className="icon"/>
              </a>
            </td>
          </tr>
        </tbody>
      </table>

      <img src="3d-mandible.svg" width="719" height="719" alt="mandible" className="image" />
    </div>
  );
};

export default MandibleTab;
