import { createServer } from "node:http";

const server = createServer((request, response) => {
  response.setHeader("Content-Type", "application/json");

  if (request.url === "/health") {
    response.statusCode = 200;
    response.end(JSON.stringify({ status: "UP" }));
    return;
  }

  response.statusCode = 404;
  response.end(JSON.stringify({ message: "Route not found" }));
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
