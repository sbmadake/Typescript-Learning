import { hostname, platform } from "node:os";

console.log("Node version:", process.version);
console.log("Host:", hostname());
console.log("Platform:", platform());
console.log("Arguments:", process.argv.slice(2));
