const express = require("express");
const cors = require("cors")
const logger = require("morgan")
const server = express()

const corsOptions = {
    origin:"*",
    methods:["GET","POST","PATCH","DELETE","PUT"],
    allowedHeaders:["Content-Type","Authorization"],
    credentials:false,
    optionSuccessStatus:200
}

server.use(cors(corsOptions))
server.use(logger("dev"))
server.use(express.json())

const userAuth = require("./routes/auth");
const getAllUsers = require("./routes/users");
const getAllResult = require("./routes/results");
const getAllStudent = require("./routes/students");

server.use("/students", getAllStudent);
server.use("/auth", userAuth);
server.use("/results", getAllResult);
server.use("/users", getAllUsers)


server.listen(3001,() => {console.log("Server listening on port 3001")
})

