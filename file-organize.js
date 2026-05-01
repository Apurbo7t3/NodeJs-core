const fs = require("fs");
const path = require("path");

const sourcePath = path.join(__dirname, "output", "messy-files");
const organizePath = path.join(__dirname, "output", "organize-files");

const categories = {
  images: [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".svg"],
  documents: [".pdf", ".doc", ".docx", ".txt", ".rtf"],
  videos: [".mp4", ".avi", ".mkv", ".mov", ".wmv"],
  audio: [".mp3", ".wav", ".flac", ".aac", ".ogg"],
  code: [".js", ".py", ".java", ".cpp", ".html", ".css"],
  archives: [".zip", ".rar", ".tar", ".gz", ".7z"],
  spreadsheets: [".xls", ".xlsx", ".csv"],
  others: [],
};
const testFiles = [
  "vacation.jpg",
  "report.pdf",
  "presentation.pptx",
  "music.mp3",
  "video.mp4",
  "script.js",
  "data.csv",
  "archive.zip",
  "photo.png",
  "notes.txt",
  "app.py",
  "movie.avi",
  "song.wav",
  "backup.tar.gz",
  "random.xyz",
  "nodejs.zip",
];

function Initialize_Directory() {
  if (!fs.existsSync(sourcePath)) {
    fs.mkdirSync(sourcePath, { recursive: true });
  }
  testFiles.forEach((file) => {
    fs.writeFileSync(path.join(sourcePath, file), `Content of ${file}`);
  });
  console.log("Messey Files created");

  if (!fs.existsSync(organizePath)) {
    fs.mkdirSync(organizePath, { recursive: true });
  }
  Object.keys(categories).forEach((category) => {
    const categoryPath = path.join(organizePath, category);
    if (!fs.existsSync(categoryPath)) {
      fs.mkdirSync(categoryPath);
    }
  });
}

function getCategory(fileName) {
  const ext = path.extname(fileName);
  for (const [category, extensions] of Object.entries(categories)) {
    if (extensions.includes(ext)) {
      return category;
    }
  }
  return "others";
}

function organize_file() {
  console.log("File Organizer Program");
  console.log("Source Path : ", sourcePath);
  console.log("Destination Path : ", organizePath);
  console.log("+".repeat(70));

  const files = fs.readdirSync(sourcePath);
  if (files.length === 0) {
    console.log("No file found for organizing...!");
  }
  console.log(`Total ${files} files Found..!\nWait organizing..!`);

  let stats = {
    total: 0,
    category: {},
  };
  files.forEach((file) => {
    const sourceDir = path.join(sourcePath, file);
    const stat = fs.statSync(sourceDir);
    if (stat.isDirectory()) {
      return;
    }
    const category = getCategory(file);
    const destinationDir = path.join(organizePath, category);
    const destinationPath = path.join(destinationDir, file);

    fs.copyFileSync(sourceDir, destinationPath);
    stats.total++;
    stats.category[category] = (stats.category[category] || 0) + 1;
    console.log(`${file} is oganized to ${category} folder`);
  });
  console.log(`Total Summary : \nFile Moved ${stats.total}\n`);
}

function helper() {
  console.log(
    "Type any of the command below :\nfor initializing directory : node file-organize.js init\nfor organizing files : node file-organize.js organize",
  );
}

command = process.argv[2];
switch (command) {
  case "init":
    Initialize_Directory();
    break;
  case "organize":
    organize_file();
    break;
  default:
    helper();
    break;
}
