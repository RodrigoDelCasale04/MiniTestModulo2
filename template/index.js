// npm i nodemon
// crear servidor npm i express
//npm i cors
// npm i dotenv
const express = require("express");
const cors = require("cors");
const apiRouter = require("./src/routes/api.routes");
const dotenv = require("dotenv");
dotenv.config();

const server = express();
server.use(cors());
server.use(express.json());
server.use("/api", apiRouter); 

server.listen(process.env.PORT, () => {
    console.log(`Server ejecutándose en http://localhost:${process.env.PORT}`);
});
