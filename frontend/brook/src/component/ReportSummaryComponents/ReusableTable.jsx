import React from "react";

const ReusableTable = ({ rows }) => {
  return (
    <div className="table-container">
      <table className="task-table">
        <thead>
          <tr className="table-header">
            <th className="table-cell">Task</th>
            <th className="table-cell">Assignee</th>
            <th className="table-cell">Task Created</th>
            <th className="table-cell">Deadline</th>
            <th className="table-cell">Priority</th>
            <th className="table-cell">Status</th>
            <th className="table-cell">Notes</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="table-row">
              <td className="table-cell">{row.task}</td>
              <td className="table-cell">{row.assignee}</td>
              <td className="table-cell">{row.taskCreated}</td>
              <td className="table-cell">{row.deadline}</td>
              <td className={`table-cell ${row.priority.toLowerCase()}`}>{row.priority}</td>
              <td className={`table-cell ${row.status.replace(" ", "-").toLowerCase()}`}>
                {row.status}
              </td>
              <td className="table-cell">{row.notes || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReusableTable;
