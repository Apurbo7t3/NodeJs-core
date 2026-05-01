const args = process.argv;
const name = args[2] || "Unknown Person";
const time = new Date().getHours();

let greeting;
if (time < 12) {
  greeting = `Its Morning ${name}`;
} else {
  greeting = `Its Night ${name}`;
}

console.log(greeting);
