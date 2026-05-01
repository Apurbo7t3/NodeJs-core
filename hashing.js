const crypto = require("crypto");
const password = "pass123";
//MD5 hasing
const has1 = crypto.createHash("md5").update(password).digest("hex");
const has2 = crypto.createHash("md5").update(password).digest("hex");

// SHA256 and SHA512 hashing
const hash3 = crypto.createHash("sha256").update(password).digest("hex");
const hash4 = crypto.createHash("sha512").update(password).digest("hex");

console.log("Password : ", password);
console.log("MD5 Hash : ", has1);
console.log("MD5 Hash : ", has2);
console.log("SHA256 Hash : ", hash3);
console.log("SHA512 Hash : ", hash4);
