import { createContext, useContext } from "react";
import { BrookApplication } from "./core/BrookApplication";

/** @type {React.Context<BrookApplication>} */
const ApplicationContext = createContext();

export const ApplicationProvider = ({ application, children }) => (
	<ApplicationContext.Provider value={application}>
		{children}
	</ApplicationContext.Provider>
);

export const useApplication = () => useContext(ApplicationContext);
