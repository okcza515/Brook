import { createContext, useContext, useState } from "react";
import { BrookApplication } from "./core/BrookApplication";

/** @type {React.Context<BrookApplication>} */
const ApplicationContext = createContext();

export const ApplicationProvider = ({ application, children }) => {
	const [role, setRole] = useState(localStorage.getItem("role") || "");
	const [userId, setUserId] = useState(localStorage.getItem("userId") || "");
	return (
		<ApplicationContext.Provider
			value={{ application, role, setRole, userId, setUserId }}
		>
			{children}
		</ApplicationContext.Provider>
	);
};

export const useApplication = () => useContext(ApplicationContext);
