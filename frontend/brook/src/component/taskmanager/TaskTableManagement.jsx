import React, { useState } from "react";
// import Header from "./components/header";
// import Sidebar from "./components/sidebar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainContent from "./components/maincontent";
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
		<Router>
			<div className="app-container">
				{/* <Header user={user} /> */}
				<div className="main-layout">
					{/* <Sidebar open={sidebarOpen} toggleSidebar={toggleSidebar} /> */}
					<Routes>
						<Route path="/tasks" element={<MainContent />} />
					</Routes>
				</div>
			</div>
		</Router>
	);
}
