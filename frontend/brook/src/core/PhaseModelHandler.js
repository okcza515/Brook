export class PhaseModelHandler {
    constructor(rootURL) {
        this.apiUrl = rootURL;
    }

    async fetchModel(phaseId) {
        try {
            const response = await fetch(`${this.apiUrl}/upload/getAllFileByPhaseId?phaseId=${phaseId}`);
            if (!response.ok) {
                throw new Error(response.message);
            }
            return await response.json();
        } catch (error) {
            console.error(error);
            throw error
        }
    }

    async uploadModel(file) {
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch(`${this.apiUrl}/upload/addFile`, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error(`Failed to upload file: ${response.statusText}`);
            }

            const data = await response.json();
            if (data.isSuccess) {
                console.log('File uploaded successfully:', data.message);
            } else {
                console.error('Error uploading file:', data.message);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    }

    
}
