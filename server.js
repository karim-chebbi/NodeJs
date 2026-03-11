

/* Creating server using NodeJs */

// require http module => core module

const http = require('http')

// declare a PORT
const PORT = 3000 || 5000

// create server
http.createServer((request, response) => {
    response.end("<h1>Hello NodeJS</h1>")
}).listen(PORT)

// run server
console.log(`Server is running on http://localhost:${PORT}`)







/* Creating file using NodeJS */

// require fs module (File System)  => core module

const fs = require('fs')

// create a file document.txt

// fs.writeFile("document.txt", "This file was created by fs module.", (error) => {
//     error ? console.log(error)
//     : console.log("File created successfully!")
// })




/* Read file with Synchronous way */  // Blocking Code

// // Step 1
// console.log("Starting...")

// // Step 2
// const data = fs.readFileSync("./document.txt")
// console.log(data.toString())

// // Step 3
// console.log("Finishing...");






/* Read file with Asynchronous way */  // Non-Blocking code

// Step 1
console.log("Starting...")

// Step 2
fs.readFile("./document.txt", (error, data) => {
    error ? console.log(error)
    : console.log(data.toString())
})

// Step 3
console.log("Finishing...");
