import { createContext, useContext, useState } from "react";
import { BrookApplication } from "./core/BrookApplication";

/** @type {React.Context<BrookApplication>} */
const ApplicationContext = createContext();

export const ApplicationProvider = ({ application, children }) => {
	const [role, setRoleState] = useState(localStorage.getItem("role") || "");
	const [userId, setUserIdState] = useState(
		localStorage.getItem("userId") || ""
	);

	const setRole = (value) => {
		setRoleState(value);
		localStorage.setItem("role", value);
	};

	const setUserId = (value) => {
		setUserIdState(value);
		localStorage.setItem("userId", value);
	};
	
	return (
		<ApplicationContext.Provider
			value={{ application, role, setRole, userId, setUserId }}
		>
			{children}
		</ApplicationContext.Provider>
	);
};

export const useApplication = () => useContext(ApplicationContext);
