const express = require("express")
const app = express()
const port = 4000
const cors = require("cors")
const linkedRoutes = require("./routes/linkedAuth")
const cookieParser = require("cookie-parser")
require("dotenv").config()
const DBConnect=require("./db/db")
const routers =require("./routes/routes")
app.use(cors({
    origin: ["http://localhost:4000","http://localhost:5173"],
    credentials: true,
}))
app.use(cookieParser())
app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use("/api/auth/linkedin",linkedRoutes)
app.use("/api",routers)
DBConnect()
app.listen(port,()=>console.log("running server "+port))