import { createContext, useContext } from "react";

const ApplicationContext = createContext();

export const ApplicationProvider = ({ application, children }) => (
  <ApplicationContext.Provider value={application}>
    {children}
  </ApplicationContext.Provider>
);

export const useApplication = () => useContext(ApplicationContext);
