import React from "react";
import { BsFillTrashFill, BsFillPencilFill } from "react-icons/bs";
import "./Table.css";

export const Table = ({ rows, deleteRow, editRow }) => {
  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>HP number</th>
            <th className="expand">Task</th>
            <th>Due Date</th>
            <th>Stage</th>
            <th>Team</th>
            <th>Assignee</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            // Delete part
            

            // Edit part

            const stageText =
              row.stage.charAt(0).toUpperCase() + row.stage.slice(1);
            return (
              <tr key={idx}>
                <td>{row.number}</td>
                <td className="expand">{row.task}</td>
                <td>{row.date}</td>
                <td>{stageText}</td>
                <td>{row.team}</td>
                <td>{row.assignee}</td>
                <td>
                  <span className="actions">
                    <BsFillTrashFill
                      className="delete-btn"
                      onClick={() => deleteRow(idx,row.number)} 
                    />
                    <BsFillPencilFill
                      className="edit-btn"
                      onClick={() => editRow(idx)}
                    />
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
