// module

// const math = require("./math.js")

// console.log(math.add(5,2))
// console.log(math.sub(5,2))

// es6
//! types of module
//? 1. local module / custom
//? 2. core module -> os, fs, path, http..
//? 3. third party module -> express, multer

//? local
//* a. commonjs module -> default
// const math = require("./math.js")
// const {add, sub} = require("./math.js")

// console.log(math.add(5,2))
// console.log(math.sub(5,2))

//* b. esm -> import/export
// default
// named
import { uptime } from "process";
import x, { sub } from "./math.js";
console.log(x);

console.log(x(2, 9));

//* npm -> node package manager
//? npm init -> initialize node project
//? npm init -y -> initialize node project
//? npm run <script_name>
//? npm install/i <package_name>
//? npm i
//? npm uninstall <package_name>
//? npm install <package_name>@2.0.0 => npm i multer@2.0.0

//! json -> js object notation
// let u = {
//     a : "a",
//     b : [],
// };

// const a = JSON.stringify(u); // convert js object into json
// console.log(a)

// console.log(JSON.parse(a)) // convert json into js object

//! node core module // path, fs, http

import os from "os";

// console.log(os.cpus());
// console.log(os.machine());
// console.log(os.platform());
// console.log(os.version());
// console.log(os.freemem());
// console.log(uptime());

import path from "path";

let dir = path.join("server", "upload", "./", "images");
console.log(dir);

// let filepath = path.resolve("./index.js") // give absolute path

// console.log(filepath)

// console.log(path.extname(filepath))
// console.log(path.dirname(filepath))
// console.log(path.basename(filepath))
// console.log(path.isAbsolute(filepath))
// console.log(path.delimiter)

import fs from "fs";

console.log("start");
// fs.readFile('./math.js','utf-8',(err, data)=>{
//     if (err){
//         console.log(err);
//         return;
//     }
//     console.log(data)
// })

// const data = fs.readFileSync('./math.js','utf-8')
// console.log(data)

// fs.writeFile("./textfile.txt","Text file content",(err) => {
//     if (err){
//         console.log(error)
//     }
// })

// fs.appendFile("./textfile.txt", "text file content\n", (error) => {
//   if (error) {
//     console.log(error);
//   }
// });

// delete
// fs.unlinkSync("./textfile.txt");

// console.log(fs.existsSync("./textfile.txt"));

// if(fs.existsSync("./textfile.txt")){
//     fs.unlinkSync("./textfile.txt");
// }

// fs.mkdir("folder", (error)=>{
//     if (error){
//         console.log(error);
//     }
//     console.log("folder created");
// })

// fs.copyFile('./textfile.txt','./folder/backup.txt',(error)=>{
//     if(error){
//         console.log(error)
//     }
// })

//! rename
// fs.rename('./textfile.txt','./file.txt',(error)=>{
//     if(error){
//         console.log(error)
//     }
// })

//! move
// fs.rename("./file.txt", "./folder/file.txt", (error) => {
//   if (error) {
//     console.log(error);
//   }
// });

//! nested folder

// fs.mkdir("./upload/images", { recursive: true }, (error) => {
//   if (error) {
//     console.log(error);
//   }
// });

// console.log("end");

// const stream = fs.createReadStream("./backup.txt");
// console.log(stream.read(0))


