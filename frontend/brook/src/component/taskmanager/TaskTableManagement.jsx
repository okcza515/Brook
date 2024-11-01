import React, { useState } from "react";
// import Header from "./addon/header";
// import Sidebar from "./addon/sidebar";
import MainContent from "./maincontent";
import "./style.css";

// Exporting App component as a function
export function Taskmanager() {
  const [sidebarOpen, setSidebarOpen] = useState(true); // useState for sidebar toggle
  const [user] = useState({ name: "Dr. John Doe" }); // Simulated user data

  // Function to toggle the sidebar
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="app-container">
      {/* <Header user={user} /> */}
      <div className="main-layout">
        {/* <Sidebar open={sidebarOpen} toggleSidebar={toggleSidebar} /> */}
        <MainContent />
      </div>
    </div>
  );
}
