import http from "http";

//* creating http server
const server = http.createServer((req, res) => {
  //  console.log(req.headers)
  // console.log(req.url)
  // console.log(req.method// GET, POST, PUT, PATCH, DELETE

  if (req.url === "/") {
    res.end("<h1>Home Page</h1>");
  } else if (req.url === "/user") {
    if (req.method === "GET") {
      res.end(`<h1>Get all user</h1>`);
    } else if (req.method === "POST") {
      res.end(`<h1>user created</h1>`);
    } else if (req.method === "DELETE") {
      res.end(`<h1>user deleted</h1>`);
    } else if (req.method === "PATCH") {
      res.end(`<h1>user updated</h1>`);
    }
  } else if (req.url === "/product") {
    if (req.method === "GET") {
      res.end(`<h1>Get all product</h1>`);
    } else if (req.method === "POST") {
      res.end(`<h1>product created</h1>`);
    } else if (req.method === "DELETE") {
      res.end(`<h1>product deleted</h1>`);
    } else if (req.method === "PATCH") {
      res.end(`<h1>product updated</h1>`);
    }
  } else {
    res.end(`<h1>can not ${req.method} on ${req.url}</h1>`);
  }
});

// ip -> 198.168.1.1

server.listen(8080, "localhost", () => {
  console.log(`server is running at http://localhost:8080`);
  console.log("press ctrl+c to close the server");
});

//? expressJs
