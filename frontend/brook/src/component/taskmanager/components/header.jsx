import React from "react";

class Header extends React.Component {
  render() {
    const { user } = this.props;

    return (
      <header className="header">
        <h2>Brook Project</h2>
        <div className="header-right">
          <button className="icon-button">📧</button>
          <div className="dropdown">
            <button className="icon-button">👤</button>
            <div className="dropdown-content">
              <p>{user.name}</p>
              <p>Settings</p>
              <p>Logout</p>
            </div>
          </div>
        </div>
      </header>
    );
  }
}

export default Header;
