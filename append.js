const fs = require("fs");

fs.writeFileSync("./output/app.log", "Log Entry of user");

let content;

content = `\n${new Date().toISOString()} user Loged In\n`;
fs.appendFile("./output/app.log", content, (err) => {
  if (err) console.log(err);
  else console.log("Log Updated..!");
});

content = `\n${new Date().toISOString()} User Signed Out\n`;
fs.appendFile("./output/app.log", content, (err) => {
  if (err) console.log(err);
  else console.log("Log Updated..!");
});

console.log("Done..!");
