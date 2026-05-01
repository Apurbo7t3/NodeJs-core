const fs = require("fs");

// Sync file read
console.log("Wiriting File Sync Mode.....");
fs.writeFileSync("./output/text-file-witten.txt", "Synchronizely Write");
console.log("Writting Completed in syn format");

// Async way wiring
console.log("Wiriting File in Async Mode.....");
fs.writeFile("./output/text-file-witten.txt", "Asychronizly Write", (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Done");
  }
});
console.log("Writting Completed in Asyn format");
