import { useState, useEffect } from "react";
import { POST } from "./util/RequestUtil";
import { Main3DRenderer } from "./component/renderer/Main3DRenderer";
import { BrookApplication } from "./core/BrookApplication";
import { LoginPage } from "./page/LoginPage";
import { UploadPage } from "./page/UploadPage";
import { Modal } from "./components/Modal";
import { Table } from "./components/Table";

import "./App.css";

let ROOT_URL = "http://localhost/";

function App() {
  let application = new BrookApplication(ROOT_URL);

  //   return (
  //     <>
  //       {/* <Main3DRenderer application={application}/> */}
  //       {/* <UploadPage /> */}
  //     </>
  //   );
  // }

  // export default App;

  const [modalOpen, setModalOpen] = useState(false);

  const [rows, setRows] = useState([
    {
      number: "HP001",
      task: "Finish monthly reporting",
      date: "Today",
      stage: "in progress",
      team: "Marketing 02",
      assignee: "John Doe",
    },
    {
      number: "HP002",
      task: "Contract signing",
      date: "Today",
      stage: "not started",
      team: "Operations",
      assignee: "Jane Smith",
    },
    {
      number: "HP001",
      task: "Market overview keynote",
      date: "Today",
      stage: "not started",
      team: "Customer care",
      assignee: "Michael Brown",
    },
  ]);
  const [rowToEdit, setRowToEdit] = useState(null);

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
      <Table rows={rows} deleteRow={handleDeleteRow} editRow={handleEditRow} />
      <button className="btn" onClick={() => setModalOpen(true)}>
        New Task
      </button>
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

export default App;
