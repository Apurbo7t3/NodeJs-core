const crypto = require("crypto");

const algorithm = "aes-256-cbc";
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

function encript(text) {
  const cypher = crypto.createCipheriv(algorithm, key, iv);
  let encriptedData = cypher.update(text, "utf-8", "hex");
  encriptedData += cypher.final("hex");
  return {
    iv: iv.toString("hex"),
    encriptedData,
  };
}

function decript(endcodedData, ivHex) {
  const decypher = crypto.Decipheriv(algorithm, key, Buffer.from(ivHex, "hex"));
  let decryptedData = decypher.update(endcodedData, "hex", "utf-8");
  decryptedData += decypher.final("utf-8");
  return decryptedData;
}
const info = "Mahade Hasan Apurbo, credit car: 123 123 123 123";
const encryption = encript(info);
const decription = decript(encryption.encriptedData, encryption.iv);
console.log("Original Data : ", info);
console.log("Encrypted Data : ", encryption.encriptedData);
console.log("Decrypted Data : ", decription);
console.log("Data Matcher : ", info === decription);
