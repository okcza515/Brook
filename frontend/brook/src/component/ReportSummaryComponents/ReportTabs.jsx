import React, { useState } from 'react';
import SummaryTab from './SummaryTab';
import MandibleTab from './MandibleTab';
import CadTab from './CadTab';
import FixationTab from './FixationTab';

export const ReportTabs = () => {
  const [activeTab, setActiveTab] = useState("summary");

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  return (
    <>
      <nav className="tab-nav">
      <button
          type="button"
          className={`tab-link ${activeTab === "summary" ? "active" : ""}`}
          onClick={() => handleTabClick("summary")}
        >
          Summary
        </button>

        <button
          type="button"
          className={`tab-link ${activeTab === "3d-mandible" ? "active" : ""}`}
          onClick={() => handleTabClick("3d-mandible")}
        >
          3D Mandible
        </button>

        <button
          type="button"
          className={`tab-link ${activeTab === "cad-model" ? "active" : ""}`}
          onClick={() => handleTabClick("cad-model")}
        >
          CAD Model
        </button>

        <button
          type="button"
          className={`tab-link ${activeTab === "fixation-plate" ? "active" : ""}`}
          onClick={() => handleTabClick("fixation-plate")}
        >
          Fixation Plate
        </button>
      </nav>

      <h1 className="overview-title">Overview</h1>
      <p className="overview-text">
        {activeTab === "summary" && (
          "Megan Fox is undergoing orthodontic treatment for mandible correction. The case involves comprehensive evaluation and continuous monitoring using CT scans and custom imaging techniques. Treatment goals include improving mandible structure, alignment, and overall oral function."
        )}
        {activeTab === "3d-mandible" && (
          "3D Mandible image analysis is currently being reviewed for better alignment."
        )}
        {activeTab === "fixation-plate" && (
          "A fixation plate is being prepared for the patient's mandible alignment."
        )}
        {activeTab === "cad-model" && (
          "Using the OSSEO Plan’s AI-driven segmentation, a precise CAD model of the mandible was created from patient data. Rotate and examine the 3D model of the patient's mandible using the controls below."
        )}
      </p>

      {/* Track Task Progress Table */}
      {activeTab === "summary" && <SummaryTab />}
      {activeTab === "3d-mandible" && <MandibleTab />}
      {activeTab === "cad-model" && <CadTab />}
      {activeTab === "fixation-plate" && <FixationTab />}
    </>
  );
};