import React, { useState } from "react";
import LinkButton from "../../component/LinkButtonComponents/LinkButton";
import "../LinkButtonComponents/LinkButton.css";
import "./ReportTable.css"; // Import the CSS file
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashCan } from '@fortawesome/free-regular-svg-icons';
import { faPenToSquare } from '@fortawesome/free-regular-svg-icons';
import { faSearch } from '@fortawesome/free-solid-svg-icons'; // Search icon
import { faAdd } from '@fortawesome/free-solid-svg-icons';

const ReportTable = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const rows = [
    {
      task: "Initial Project Setup",
      date: "2024-10-31",
      description: "Set up the initial project environment and dependencies.",
      update: "N/A",
      completed: "N/A",
      status: "1",
    },
    {
      task: "User Authentication",
      date: "2024-10-30",
      description: "Implement login and registration modules.",
      update: "2024-10-31",
      completed: "N/A",
      status: "2",
    },
    {
      task: "Database Optimization",
      date: "2024-10-29",
      description: "Optimize database queries for better performance.",
      update: "2024-10-31",
      completed: "2024-10-31",
      status: "3",
    },
    {
        task: "UI Component Development",
        date: "2024-10-28",
        description: "Develop reusable UI components for the project.",
        update: "N/A",
        completed: "N/A",
        status: "1",
    },
    // Add more rows as needed
  ];

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredRows = rows.filter((row) => 
    row.task.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="table-container">
      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          className="search-bar"
          placeholder="Search by name"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <button className="search-icon-button">
          <FontAwesomeIcon icon={faSearch} />
        </button>

        <div className="add-container">
        <div className="add-button">
          <button className="add-icon-button">
            <FontAwesomeIcon icon={faAdd} />
            <p> New Task </p>
          </button>
        </div>
      </div>
      </div>
      
      <table className="report-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Created At</th>
            <th>Description</th>
            <th>Updated At</th>
            <th>Completed At</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {filteredRows.map((row, index) => (
            <tr key={index}>
              <td>{row.task}</td>
              <td>{row.date}</td>
              <td>{row.description}</td>
              <td>{row.update}</td>
              <td>{row.completed}</td>
              <td>{row.status}</td>
              <td className="actions-cell">
                {row.action}
                <div className="action-buttons">
                    <button className="action-edit">
                        <FontAwesomeIcon className="icon-delete" icon={faPenToSquare} />
                    </button>
                    <button className="action-delete">
                        <FontAwesomeIcon className="icon-delete" icon={faTrashCan} />
                    </button>
                    <LinkButton />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReportTable;
