const express = require("express")
const {Pool} = require("pg")

const pool = new Pool({
    database:process.env.db_name || "postgres",
    user:process.env.db_userName || "postgres",
    host:process.env.db_host || "localhost",
    password:process.env.db_password || "naomi701",
    port:process.env.db_port || 5432
})

pool.connect((error)=>{
    if(error){
        console.log("Database connection failed")
    } else{
        console.log("Database connected successfully")
    }
})

module.exports = pool;