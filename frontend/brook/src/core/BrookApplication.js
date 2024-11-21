// import { Main3DRenderer } from "./Main3DRenderer";
// import { PatientHandler } from "./PatientHandler";
// import { UserHandler } from "./UserHandler";
// import { LoginHandler } from "./LoginHandler";
// import { DoctorFormBuilder } from "./DoctorHandler";
// import { LoginHandler } from "./LoginHandler";
import { DoctorFormBuilder } from "./DoctorHandler";

export class BrookApplication {
	constructor(rootURL) {
		this.rootURL = rootURL;
		// this.main3DRenderer = new Main3DRenderer();
		// this.patient = {};
		// this.patient.addFormHandler = new PatientHandler();
		// this.userHandler = new UserHandler(rootURL);
		// this.loginHandler = new LoginHandler(rootURL);
		// this.doctorFormBuilder = new DoctorFormBuilder(rootURL)
		// this.loginHandler = new LoginHandler(rootURL);
		this.doctorFormBuilder = new DoctorFormBuilder(rootURL)
	}
}
