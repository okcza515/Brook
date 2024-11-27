import React from 'react';

const FixationTab = () => {
  return (
    <div className="flex-container">
      <div className="left-column">
        <h3 className="title">Cutting Planes</h3>
        <table className="table">
          <thead>
            <tr className="table-header">
              <th className="table-cell">Plane</th>
              <th className="table-cell">Specification</th>
              <th className="table-cell">Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="table-cell">Sagittal Plane</td>
              <td className="table-cell">Angle</td>
              <td className="table-cell">30 degrees</td>
            </tr>
            <tr>
              <td className="table-cell">Coronal Plane</td>
              <td className="table-cell">Distance</td>
              <td className="table-cell">20 mm</td>
            </tr>
          </tbody>
        </table>

        <h3 className="title">Drilling Angles and Holes</h3>
        <table className="table">
          <thead>
            <tr className="table-header">
              <th className="table-cell">Holes</th>
              <th className="table-cell">Angle</th>
              <th className="table-cell">Depth</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="table-cell">Hole 1</td>
              <td className="table-cell">45</td>
              <td className="table-cell">10 mm</td>
            </tr>
            <tr>
              <td className="table-cell">Hole 2</td>
              <td className="table-cell">30</td>
              <td className="table-cell">8 mm</td>
            </tr>
          </tbody>
        </table>

        <h3 className="title">Fixation Plate</h3>
        <table className="table">
          <thead>
            <tr className="table-header">
              <th className="table-cell">Dimension x, y</th>
              <th className="table-cell">Diameter</th>
              <th className="table-cell">Parameter</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="table-cell">2</td>
              <td className="table-cell">3 mm</td>
              <td className="table-cell">1</td>
            </tr>
            <tr>
              <td className="table-cell">2</td>
              <td className="table-cell">3 mm</td>
              <td className="table-cell">1</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="right-column">
        <img src="fixation.svg" alt="fixation plate" className="fixation-image" />
        <img 
          src="export button.svg" 
          alt="export" 
          className="export-button" 
        />
      </div>
    </div>
  );
}

export default FixationTab;
