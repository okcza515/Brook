import { Outlet, Link, useNavigate } from "react-router-dom";
import routeConfig from "../routes/route.config";
import { useState } from "react";

// Todo: Refactor

export const Layout = () => {
	return (
		<>
			<Test />
			<Outlet />
		</>
	);
};
