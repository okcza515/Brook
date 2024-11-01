import React from "react";

class MainContent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tasks: [],
      searchQuery: "",
    };
  }

  componentDidMount() {
    fetch("/test.json")
      .then((response) => response.json())
      .then((data) => {
        this.setState({ tasks: data });
      })
      .catch((error) => {
        console.error("Error fetching tasks:", error);
      });
  }

  handleSearchChange = (event) => {
    this.setState({ searchQuery: event.target.value });
  };

  filterTasks = () => {
    const { searchQuery, tasks } = this.state;
    return tasks.filter((task) =>
      task.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  getStatusLabel(status) {
    switch (status) {
      case 1:
        return <span className="status-not-started">Not Started</span>;
      case 2:
        return <span className="status-in-progress">In Progress</span>;
      case 3:
        return <span className="status-completed">Completed</span>;
      default:
        return <span>Unknown</span>;
    }
  }

  render() {
    const filteredTasks = this.filterTasks();

    return (
      <main className="main-content">
        <div className="search-bar">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search by name"
              className="search-input"
              value={this.state.searchQuery}
              onChange={this.handleSearchChange}
            />
            <button className="search-button">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.2em"
                height="1.2em"
                viewBox="0 0 24 24"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0m18 11l-6-6"
                />
              </svg>
            </button>
          </div>
          <button className="new-task-button">New Task</button>
        </div>

        {filteredTasks.length > 0 ? (
          <div className="task-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Project ID</th>
                  <th>Assigned To</th>
                  <th>Diagnosing Case ID</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Created At</th>
                  <th>Completed At</th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.map((task, index) => (
                  <tr key={index}>
                    <td>
                      <a href="#" className="task-link">
                        {task.name}
                      </a>
                    </td>
                    <td>{task.description}</td>
                    <td>{task.projectID}</td>
                    <td>{task.assignTo}</td>
                    <td>{task.diagnosingCaseID}</td>
                    <td>{task.priority}</td>
                    <td>{this.getStatusLabel(task.status)}</td>
                    <td>{task.createdAt}</td>
                    <td>{task.completedAt || "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="no-tasks">No Tasks</div>
        )}
      </main>
    );
  }
}

export default MainContent;
