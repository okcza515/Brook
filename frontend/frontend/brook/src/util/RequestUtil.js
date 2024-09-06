export function POST(url, data, callback){
	let dumped = JSON.stringify(data);
	let received = ""; 
	fetch(url, {
		credentials: "same-origin",
		mode: "same-origin",
		method: "post",
		headers: { "Content-Type": "application/json" },
		body: dumped
	})
		.then(response => {
			console.log(response);
			if (response.status === 200) {
				return response.json();
			} else {
				console.log("Status: " + response.status)
				return Promise.reject("server")
			}
		}).then(raw => {
			callback(raw);
		})
		.catch(error => {
			if (error === "server") return
			console.error(error)
		})
	return received;
}