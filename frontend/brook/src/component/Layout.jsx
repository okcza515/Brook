import NavByRole from "../pages/NavByRole";
import { NavigationBar } from "./NavigationBar";
import { Outlet } from "react-router-dom";

export function Layout({ application }) {
	return (
		<div>
			<NavByRole />
			<NavigationBar application={application} />
			<Outlet />
		</div>
	);
}
