import { useApplication } from "../../ApplicationContext";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
// import PhaseTable from "../../page/PhaseTable";

const CaseDetails = () => {
	const { application } = useApplication();
	const [caseDetails, setCaseDetails] = useState();
	const { caseId } = useParams();
	const [isLoading, setisLoading] = useState(true)
	
	useEffect(() => {
		async function fetchData() {
			try {
				const caseData = await application.caseHandler.getCaseByCaseId(caseId);
				setCaseDetails(caseData.case);
			} catch (error) {
				console.log("Error fetching patient:", error);
			}
			setisLoading(false)
		}

		fetchData();
	}, [caseId]);

	if (isLoading) {
		return <div>Loading case details...</div>;
	}

	if (!caseDetails) {
		return <div>no case details</div>;
	}

	return (
		<>
			<div>Case Details for ID: {caseDetails.id}</div>
			{/* <ul>
				<li>createdAt :{caseDetails.createdAt}</li>
				<li>description :{caseDetails.description}</li>
				<li>doctorId :{caseDetails.doctorId}</li>
				<li>id :{caseDetails.id}</li>
				<li>isDeleted :{caseDetails.isDeleted}</li>
				<li>
					members :
					<ul>
						{caseDetails.members?.map((member, index) => (
							<li key={member.id}>
								<li>member {index+1} : firstname: {member.firstName}, lastname: {member.lastName}, technician id: {member.id}</li>
							</li>
						))}
					</ul>
				</li>
				<li>patientId :{caseDetails.patientId}</li>
				<li>phases :{caseDetails.phases}</li>
				<li>priority :{caseDetails.priority}</li>
				<li>status :{caseDetails.status}</li>
				<li>title :{caseDetails.title}</li>
			</ul> */}
			{/* <PhaseTable caseDetails={caseDetails}/> */}
		</>
	);
};

const routedCaseDetail = {
	path: "/patients/:patientId/cases/:caseId",
	isProtected: true,
	name: "CaseDetails",
	allowedRoles: ["admin", "doctor", "technician"],
	element: CaseDetails,
};

export default CaseDetails;
// export default routedCaseDetail;
