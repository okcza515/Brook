import { Main3DRenderer } from "./Main3DRenderer";
import { PatientAddFormHandler } from "./PatientAddFormHandler"

export class BrookApplication{
	constructor(rootURL){
		this.rootURL = rootURL;
		this.main3DRenderer = new Main3DRenderer();
		this.patient = {};
		this.patient.addFormHandler = new PatientAddFormHandler();
	}
}