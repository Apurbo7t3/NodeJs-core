const path = require("path");

// Current path of the file
console.log(`${"+".repeat(50)}"`);

console.log("Current Directory : ", __dirname);
console.log("Current File : ", __filename);

console.log(`${"+".repeat(50)}`);

const filepath = "/apurbo/documents/info.pdf";
console.log(" Path : ", filepath);
console.log("Directory : ", path.dirname(filepath));
console.log("Base name : ", path.basename(filepath));
console.log("Extendion : ", path.extname(filepath));
console.log("File name : ", path.basename(filepath, path.extname(filepath)));

console.log(`${"+".repeat(50)}`);

const parsed = path.parse(filepath);
console.log("Parsed path object: ", parsed);

console.log(`${"+".repeat(50)}`);

console.log("Formated path: ", path.format(parsed));
