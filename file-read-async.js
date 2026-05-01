const fs = require("fs");

fs.readFile("./data/diary.txt", "utf-8", (err, data) => {
  if (err) console.log(err.message);
  console.log("Content :");
  console.log(data);
});

console.log("Reading Done");
