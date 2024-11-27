const CaseDetails = () => {
	return <div>CaseDetails</div>;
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
