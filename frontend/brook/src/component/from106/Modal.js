import React, { useState } from "react";
import "./Modal.css";

export const Modal = ({ closeModal, onSubmit, defaultValue }) => {
  const [formState, setFormState] = useState(
    defaultValue || {
      number: "",
      task: "",
      date: "",
      stage: "in progress",
      team: "",
      assignee: "",
    }
  );
  const [errors, setErrors] = useState("");

  const validateForm = () => {
    if (
      formState.number &&
      formState.task &&
      formState.date &&
      formState.stage &&
      formState.team &&
      formState.assignee
    ) {
      return true;
    } else {
      let errorFields = [];
      for (const [key, value] of Object.entries(formState)) {
        if (!value) {
          errorFields.push(key);
        }
      }
      setErrors(errorFields.join(", "));
      return false;
    }
  };

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  // Create Task
  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://127.0.0.1:5000/${defaultValue ? "update_task" : "create_task"}`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formState)
      });
      const data = await response.json();
      console.log(data)
    } catch (error) {
      console.error("error", error);
    }
    if (!validateForm()) return;

    onSubmit(formState);

    closeModal();
  };

  return (
    <div
      className="modal-container"
      onClick={(e) => {
        if (e.target.className === "modal-container") closeModal();
      }}
    >
      <div className="modal">
        <form>
          <div className="form-group">
            <label htmlFor="number">HP number</label>
            <input
              name="number"
              value={formState.number}
              onChange={handleChange}
              readOnly={defaultValue ? true : false}
            />
          </div>
          <div className="form-group">
            <label htmlFor="task">Task</label>
            <textarea
              name="task"
              value={formState.task}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="date">Due Date</label>
            <input name="date" value={formState.date} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="stage">Stage</label>
            <select
              name="stage"
              value={formState.stageText}
              onChange={handleChange}
            >
              <option value="in">In progress</option>
              <option value="not">Not started</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="team">Team</label>
            <input name="team" value={formState.team} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="assignee">Assignee</label>
            <input
              name="assignee"
              value={formState.assignee}
              onChange={handleChange}
            />
          </div>
          {errors && (
            <div className="error">{`กรุณาป้อนข้อมูล: ${errors}`}</div>
          )}
          <button type="submit" className="btn" onClick={handleSubmit}>
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};
