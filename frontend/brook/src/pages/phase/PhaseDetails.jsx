// import PhaseTable from "../../page/PhaseTable";
import TaskDetails from "../task/TaskDetails";
import { useApplication } from "../../ApplicationContext";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const PhaseDetails = () => {
	const { application } = useApplication();
	const [phaseDetails, setPhaseDetails] = useState();
	const { phaseId } = useParams();
	const [isLoading, setisLoading] = useState(true)

	useEffect(() => {
		async function fetchData() {
			try {
				console.log("from PhaseDetail", phaseId);
				const phaseData = await application.phaseHandler.getPhaseByPhaseId(phaseId);
				
				// Check the structure of the received data
				console.log("Fetched phase data:", phaseData);
				
				// Correctly set phase details based on fetched data
				setPhaseDetails(phaseData["0"] || phaseData); // Adjust based on the actual data structure
			} catch (error) {
				console.error("Error fetching phase details:", error);
			}
			setisLoading(false);
		}
	
		fetchData();
	}, [phaseId]);

	if (isLoading) {
		return <div>Loading phase details...</div>;
	}

	if (!phaseDetails) {
		return <div>no phase details
		</div>;
	}

	return (
		<div>
			{/* PhaseDetails
			<PhaseTable /> */}
			<TaskDetails phaseDetails={phaseDetails}/>
			{/* Access id from phaseDetails */}
			<li>ID: {phaseDetails?.id}</li> 
			<li>name: {phaseDetails?.phaseName}</li> 
			PhaseDetails
			{/* <PhaseTable /> */}
			{/* <TaskPage PhaseTable={PhaseTable}/> */}
		</div>
	);
};
export default PhaseDetails;
