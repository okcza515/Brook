import React from "react";

class MainContent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tasks: {
        today: [],
        tomorrow: [],
        thisWeek: [],
      },
      searchQuery: "",
    };
  }

  componentDidMount() {
    fetch("/test.json")
      .then((response) => response.json())
      .then((data) => {
        console.log(data.tasks);
        this.setState({ tasks: data.tasks });
      })
      .catch((error) => {
        console.error("Error fetching tasks:", error);
      });
  }

  handleSearchChange = (event) => {
    this.setState({ searchQuery: event.target.value });
  };

  filterTasks = (tasks) => {
    const { searchQuery } = this.state;
    return tasks.filter((task) =>
      task.task.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  renderTaskTable(category, tasks) {
    const filteredTasks = this.filterTasks(tasks);
    return (
      <>
        <h3 className="category-state">{category}</h3>
        <div className="task-category">
          <table className="task-table">
            <thead>
              <tr>
                <th>HP Number</th>
                <th>Task</th>
                <th>Due Date</th>
                <th>Stage</th>
                <th>Team</th>
                <th>Assignee</th>
                <th>Other</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task, index) => (
                  <tr key={index}>
                    <td>{task.HP_Num}</td>
                    <td>
                      <a href="#" className="task-link">
                        {task.task}
                      </a>
                    </td>
                    <td>{task.dueDate}</td>
                    <td style={{ color: this.getStageColor(task.stage) }}>
                      {task.stage}
                    </td>
                    <td>{task.team}</td>
                    <td>{task.assignee}</td>
                    <td className="other-tools">
                      <button>Edit</button>
                      <button>Duplicate</button>
                      <button>Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">No tasks available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  getStageColor(stage) {
    switch (stage) {
      case "In progress":
        return "DarkGoldenRod";
      case "Not started":
        return "red";
      default:
        return "black";
    }
  }

  render() {
    const { today, tomorrow, thisWeek } = this.state.tasks;
    return (
      <main className="main-content">
        <div className="search-bar">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search Task"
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

        {this.renderTaskTable("Today's Tasks", today)}
        {this.renderTaskTable("Tomorrow's Tasks", tomorrow)}
        {this.renderTaskTable("This Week's Tasks", thisWeek)}
      </main>
    );
  }
}

export default MainContent;
