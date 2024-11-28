import { createContext, useContext, useState } from "react";
import { BrookApplication } from "./core/BrookApplication";

/** @type {React.Context<BrookApplication>} */
const ApplicationContext = createContext();

export const ApplicationProvider = ({ application, children }) => {
	const [role, setRole] = useState(localStorage.getItem("role") || "");
	return (
		<ApplicationContext.Provider value={{ application, role, setRole }}>
			{children}
		</ApplicationContext.Provider>
	);
};

export const useApplication = () => useContext(ApplicationContext);
