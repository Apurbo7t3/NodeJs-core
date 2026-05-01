const os = require("os");

console.log("Platform Information:");
console.log("+".repeat(50));

console.log("Platform : ", os.platform());
console.log("Architecture : ", os.arch());
console.log("Type ; ", os.type());
console.log("Release : ", os.release());
console.log("Host : ", os.hostname());

console.log("Cpu Information:");
console.log("+".repeat(50));
const cpus = os.cpus();
console.log("Model : ", cpus[0].model);
console.log("Number of core", cpus.length);
console.log("Speed : ", cpus[0].speed);

console.log("Memory Information:");
console.log("+".repeat(50));
console.log("Total memory : ", os.totalmem() / 1024 / 1024 / 1024);
console.log("Free memory : ", os.freemem() / 1024 / 1024 / 1024);

console.log("Cpu Uptime :");
console.log("+".repeat(50));
const uptime = os.uptime();
console.log("Days : ", Math.floor(uptime / (24 * 60 * 60)));
console.log("Hours : ", Math.floor((uptime % (24 * 60 * 60)) / 3600));
console.log("Minutes : ", Math.floor((uptime % 3600) / 60));
console.log("+".repeat(50));
