const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app  = express()
const connectdb = require("./src/config/db.js");
const userRoute=require("./src/router/user.route.js")

app.use(express.json());

connectdb()

app.use("/",userRoute);





app.use("/",(req,res)=>{
    res.send("backend started")
})
app.listen(5000,(req, res)=>{
    console.log("backend is running on 5000");
})