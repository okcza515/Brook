import React, { useState } from "react";

const Sidebar = () => {
  // State to keep track of the active menu item
  const [activeItem, setActiveItem] = useState("My Tasks");

  // Function to update the active item
  const handleItemClick = (item) => {
    setActiveItem(item);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-content">
        <div
          className={`sidebar-item ${activeItem === "Dashboard" ? "active" : ""}`}
          onClick={() => handleItemClick("Dashboard")}
        >
          Dashboard
        </div>
        <hr className="divider" />
        <div
          className={`sidebar-item ${activeItem === "My Tasks" ? "active" : ""}`}
          onClick={() => handleItemClick("My Tasks")}
        >
          My Tasks
        </div>
        <hr className="divider" />
        <div
          className={`sidebar-item ${activeItem === "Notifications" ? "active" : ""}`}
          onClick={() => handleItemClick("Notifications")}
        >
          Notifications
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
