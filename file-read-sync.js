const fs = require("fs");
console.log("Start reading....");
try {
  data = fs.readFileSync("./data/diary.txt", "utf-8");
  console.log("Content: ");
  console.log(data);
} catch (error) {
  console.log(error);
}
console.log("Reading done");
