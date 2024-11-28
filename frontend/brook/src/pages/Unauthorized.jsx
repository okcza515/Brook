import { useEffect } from "react";
import { useApplication } from "../ApplicationContext";
import { useNavigate } from "react-router-dom";

const Unauthorized = () => {
	const { role, userId } = useApplication();

	const navigate = useNavigate();

	useEffect(() => {
		if (!role && !userId) {
			navigate("/login");
		}
	}, []);

	if (!!role && !!userId) {
		return (
			<h1 style={{ color: "red", padding: "0 .5rem" }}>Unauthorized</h1>
		);
	}
};
export default Unauthorized;
