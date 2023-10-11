import fs from "fs";
export const Now = () => Math.round(new Date().getTime() / 1000);

const copyObject = (object: any) => {
	return JSON.parse(JSON.stringify(object))
}

const saveFiles = async (fileName, data) => {
	const contractsDir = "./build/";

	if (!fs.existsSync(contractsDir)) {
		fs.mkdirSync(contractsDir);
	}

	fs.writeFileSync(contractsDir + fileName, data);
	console.log("export file", fileName);
};

function delay(delayTimes) {
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve(2);
		}, delayTimes);
	});
}

function getStableKey(s) {
	switch (s) {
		case "constructor":
			return "construtor1"
		default:
			return s
	}
}

export { copyObject, saveFiles, delay, getStableKey };