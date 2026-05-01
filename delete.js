const fs = require("fs");
// Synchronizliy deleting
fs.writeFileSync("./output/temp.txt", "abcdefg....");
console.log("File Creted in Sync format....");

if (fs.existsSync("./output/temp.txt")) {
  fs.unlinkSync("./output/temp.txt");
  console.log("File deled  in Sync format....");
} else {
  console.log("No file fond..!");
}

try {
  fs.unlinkSync("./output/temp.txt");
  console.log("File deleted in Sync format....");
} catch (error) {
  console.error(error.message);
}

// deleting Async format
fs.writeFile("./output/temp.txt", "abcdefg....", (err) => {
  if (err) console.error(err);
  else {
    console.log("File Creted in Async format....");
    fs.unlink("./output/temp.txt", (err) => {
      if (err) console.error(err);
      else console.log("File deleted in Async format....");
    });
  }
});
