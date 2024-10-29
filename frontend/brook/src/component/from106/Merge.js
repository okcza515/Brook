import React, { useState, useEffect } from "react";
import { Table } from "./Table";
import { Modal } from "./Modal";
import "./Merge.css";

function Merge() {
    const [modalOpen, setModalOpen] = useState(false);
    const [rows, setRows] = useState([]);
    const [rowToEdit, setRowToEdit] = useState(null);

    // Fetch the tasks from the API
    useEffect(() => {
        fetch("http://127.0.0.1:5000/testpage")
            .then(response => response.json())
            .then(data => {
                // Assuming you want to combine today's and this week's tasks into the `rows` state
                const todayTasks = data.tasks.today.map(task => ({
                    number: task.HP_Num,
                    task: task.task,
                    date: task.dueDate,
                    stage: task.stage,
                    team: task.team,
                    assignee: task.assignee,
                }));

                const thisWeekTasks = data.tasks.thisWeek.map(task => ({
                    number: task.HP_Num,
                    task: task.task,
                    date: task.dueDate,
                    stage: task.stage,
                    team: task.team,
                    assignee: task.assignee,
                }));

                const tomorrowTasks = data.tasks.tomorrow.map(task => ({
                    number: task.HP_Num,
                    task: task.task,
                    date: task.dueDate,
                    stage: task.stage,
                    team: task.team,
                    assignee: task.assignee,
                }));

                setRows([...todayTasks, ...thisWeekTasks, ...tomorrowTasks]);
            })
            .catch(error => {
                console.error("Error fetching data: ", error);
            });
    }, []);

    const handleDeleteRow = (targetIndex) => {
        setRows(rows.filter((_, idx) => idx !== targetIndex));
    };

    const handleEditRow = (idx) => {
        setRowToEdit(idx);
        setModalOpen(true);
    };

    const handleSubmit = (newRow) => {
        rowToEdit === null
            ? setRows([...rows, newRow])
            : setRows(
                rows.map((currRow, idx) => {
                    if (idx !== rowToEdit) return currRow;
                    return newRow;
                })
            );
    };

    return (
        <div className="container">
            <div className="inner-container">
                <button className="btn" onClick={() => setModalOpen(true)}>
                    New Task
                </button>
                <Table rows={rows} deleteRow={handleDeleteRow} editRow={handleEditRow} />
            </div>

            {modalOpen && (
                <Modal
                    closeModal={() => {
                        setModalOpen(false);
                        setRowToEdit(null);
                    }}
                    onSubmit={handleSubmit}
                    defaultValue={rowToEdit !== null && rows[rowToEdit]}
                />
            )}
        </div>
    );
}

export default Merge;
