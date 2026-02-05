const express = require('express')
const app = express()
require("dotenv").config();
const PORT = process.env.PORT;
app.get("/",(req,res)=>{
    res.send('hello world')
})

app.get("/login",(req,res)=>{
    res.send('<h1> hello login </h1>')
})

app.get("/twitter",(req,res)=>{
    res.send('<h1>twitter </h1>')
})
app.listen(process.env.PORT,()=>{
    console.log(`server running on ${PORT}`);
    
})