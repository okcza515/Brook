import { Outlet, Link, useNavigate } from "react-router-dom";
import routeConfig from "../routes/route.config";
import { useState } from "react";

// Todo: Refactor
const Test = () => {
	const roleInStorage = localStorage.getItem("role");
	const [role, setRole] = useState(roleInStorage);
	const navigate = useNavigate();
	const changeRole = (r) => {
		localStorage.setItem("role", r);
		setRole(r);
		navigate("/");
	};
	const roleStyle = {
		background: "pink",
		display: "flex",
		gap: "0 .2rem",
		padding: ".5rem",
	};
	const activeButtonStyle = {
		border: "1px solid white",
		borderRadius: "5px",
		background: "#115724",
		color: "white",
		padding: ".3rem",
	};
	const buttonStyle = {
		border: "1px solid white",
		cursor: "pointer",
		borderRadius: "5px",
		background: "#dedede",
		padding: ".3rem",
	};
	return (
		<div>
			Current Role: {role}
			<div style={roleStyle}>
				{["admin", "doctor", "technician"].map((item) => (
					<div
						key={item}
						style={role === item ? activeButtonStyle : buttonStyle}
						onClick={() => {
							changeRole(item);
						}}
					>
						{item}
					</div>
				))}
			</div>
			<nav
				style={{
					display: "flex",
					gap: ".5rem",
					flexWrap: "wrap",
					padding: ".5rem",
				}}
			>
				{routeConfig.map((route, index) => {
					// Show the route only if it's not protected or if the user's role is allowed
					if (
						!(
							route.path === "*" || route.name === "Unauthorized"
						) &&
						(!route.isProtected ||
							(route.allowedRoles &&
								route.allowedRoles.includes(role)))
					) {
						return (
							<Link to={route.path} key={index}>
								<div
									style={{
										width: "10rem",
										textAlign: "center",
										border: "1px solid black",
										padding: ".25rem",
										background: "#e2e2e2",
									}}
								>
									{route.name}
								</div>
							</Link>
						);
					}
					return null;
				})}
			</nav>
		</div>
	);
};
export const Layout = () => {
	return (
		<>
			<Test />
			<Outlet />
		</>
	);
};
