
console.log("1. Start");

setTimeout(() => {
  console.log("2. Timer callback");
}, 0);

const fs = require("fs");

fs.readFile("sample.txt", "utf8", () => {
  console.log("3. File read callback");
});

setImmediate(() => {
  console.log("4. Immediate callback");
});

process.nextTick(() => {
  console.log("5. Next Tick");
});

Promise.resolve().then(() => {
  console.log("6. Promise callback");
});

console.log("7. End");
