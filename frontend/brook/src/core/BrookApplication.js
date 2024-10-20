import { Main3DRenderer } from "./Main3DRenderer";

export class BrookApplication{
	constructor(rootURL){
		this.rootURL = rootURL;
		this.main3DRenderer = new Main3DRenderer();
	}
}