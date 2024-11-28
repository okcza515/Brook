import { Main3DRenderer } from "./Main3DRenderer";
import { PatientHandler } from "./PatientHandler";
import { UserHandler } from "./UserHandler";
import { LoginHandler } from "./LoginHandler";
import { DoctorFormBuilder, DoctorHandler } from "./DoctorHandler";
import { CaseHandler } from "./CaseHandler";
import { PhaseHandler } from "./PhaseHandler";
import { PhaseModelHandler } from "./PhaseModelHandler";
import { TaskHandler } from "./TaskHandler";
export class BrookApplication {
	constructor(rootURL) {
		this.rootURL = rootURL;
		this.main3DRenderer = new Main3DRenderer();
		//this.patient = {};
		this.patientHandler = new PatientHandler(rootURL);
		//this.patient.addFormHandler = new PatientHandler(rootURL);
		this.userHandler = new UserHandler(rootURL);
		this.loginHandler = new LoginHandler(rootURL);
		this.caseHandler = new CaseHandler(rootURL);
		this.doctorFormBuilder = new DoctorFormBuilder(rootURL);
		this.phaseHandler = new PhaseHandler(rootURL);
		this.phaseModelHandler = new PhaseModelHandler(rootURL);
		this.taskHandler = new TaskHandler(rootURL);
		this.doctorHandler = new DoctorHandler(rootURL);
	}
}
