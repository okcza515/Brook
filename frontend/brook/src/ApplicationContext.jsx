import { createContext, useContext, useEffect, useState } from "react";
import { BrookApplication } from "./core/BrookApplication";
import { UserRoleName } from "./config/userRole";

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
		return;
	};

	const setUserId = (value) => {
		setUserIdState(value);
		localStorage.setItem("userId", value);
		return;
	};

	const setUser = (userId, role) => {
		setRole(role);
		setUserId(userId);
	};

	const removeUser = async () => {
		if (application.loginHandler.getStatus()) {
			await application.loginHandler.logout();
		}
		localStorage.removeItem("role");
		localStorage.removeItem("userId");
		setRoleState(null);
		setUserIdState(null);
		return;
	};

	const checkUser = async (userId) => {
		const response = await application.userHandler.getUserByUserId(userId);
		if ("isSuccess" in response) {
			if (!response.isSuccess) {
				removeUser();
				return;
			}
		}
		setUser(response.id, UserRoleName[response.role]);
	};

	useEffect(() => {
		if (userId) {
			checkUser(userId);
		} else {
			removeUser();
		}
	}, []);

	return (
		<ApplicationContext.Provider
			value={{
				application,
				role,
				setRole,
				userId,
				setUserId,
				setUser,
				removeUser,
			}}
		>
			{children}
		</ApplicationContext.Provider>
	);
};

export const useApplication = () => useContext(ApplicationContext);
