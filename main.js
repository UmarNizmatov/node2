const common = require("./math.cjs");

(async () => {
  const esmodule = await import("./math.mjs");
  const { greet } = await import("./greet.mjs");
  console.log("  ====== Vazifa 4 =====");
  console.log(greet());
  console.log("  ====== Vazifa 4 =====");
  console.log("  ====== Vazifa 1 =====");
  console.log(common.add(5, 3));
  console.log(common.subtract(5, 3));
  console.log(esmodule.multiply(5, 3));
  console.log(esmodule.divide(5, 3));
  console.log("  ====== Vazifa 1 =====");
})();
console.log("  ====== Vazifa 2 =====");
const path = require("node:path");
console.log(__filename, __dirname);
console.log(path.basename(__filename));
console.log(process.platform);
const a = Number(process.argv[2]);
const b = Number(process.argv[3]);
console.log("argv orqali " + common.add(a, b));
console.log("  ====== Vazifa 2 =====");
console.log("  ====== Vazifa 3 =====");
const fs = require("node:fs");
fs.writeFileSync("hello.txt", "Hello, Node.js!");
let data = fs.readFileSync("hello.txt", "utf8");
console.log(data);
console.log(path.join(__dirname, "hello.txt"));
const os = require("node:os");
console.log(os.arch());
console.log(os.platform());
console.log(os.freemem());
console.log(os.machine());
console.log("  ====== Vazifa 3 =====");
const axios = require("axios");
(async () => {
  try {
    console.log("  ====== Vazifa 5 =====");
    const res = await axios.get("https://jsonplaceholder.typicode.com/users");
    console.log(res.data);
    console.log("  ====== Vazifa 5 =====");
  } catch (error) {
    console.error("Xatolik yuz berdi:", error);
  }
})();

console.log("  ====== Vazifa 6 =====");
const foydalanuvchilar = {
  user1: { nomi: "Ali", yosh: 18, kasbi: "Talaba" },
  user2: { nomi: "Vali", yosh: 22, kasbi: "Dasturchi" },
  user3: { nomi: "Hasan", yosh: 30, kasbi: "Muhandis" },
};

console.table(foydalanuvchilar);
const xodimlar = [
  { ID: 1, ism: "Akmal", lavozim: "Manager", maosh: 500 },
  { ID: 2, ism: "Dilshod", lavozim: "Dasturchi", maosh: 800 },
  { ID: 3, ism: "Aziza", lavozim: "Dizayner", maosh: 600 },
];

console.table(xodimlar);
console.log("  ====== Vazifa 6 =====");
//console.table() metodi ishlatish uchun bizga objectlar kerak boladi shunda tabl eng tepasi  key boladi va valuesi esa  qolgani
