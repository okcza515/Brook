export class PhaseModelHandler {
    constructor(rootURL) {
        this.apiUrl = rootURL;
    }

    async fetchModel(phaseId) {
        try {
            const response = await fetch(`${this.apiUrl}/upload/getAllFileByPhaseId`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    "phaseId": phaseId
                })
            });
            if (!response.ok) {
                throw new Error("Error fetching models.");
            }
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
        }
    }

    async uploadModel(phaseId, file) {
        const formData = new FormData();
        formData.append('phaseId',phaseId);
        formData.append('file', file);

        try {
            const response = await fetch(`${this.apiUrl}/upload/addFile`, {
                method: 'POST',
                body: formData,
            });
            if (!response.ok) {
                throw new Error("Error uploading model.");
            }
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
        }
    }

    async getModel(phaseId, modelId) {
        try {
            const response = await fetch(`${this.apiUrl}/upload/getFile`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    "phaseId": phaseId,
                    "modelId": modelId
                })
            });
            if (!response.ok) {
                throw new Error("Error getting model.");
            }
            const fileBlob = await response.blob();
            return fileBlob;
        } catch (error) {
            console.error('Error:', error);
        }
    }

    async getPatientInfo(patientId) {
        try {
            const response = await fetch(`${this.apiUrl}/getPatient?patientId=${patientId}`);
            if (!response.ok) {
                throw new Error("Error getting phase data.")
            }
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
        }
    }
}
