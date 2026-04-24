const bcrypt = require("bcrypt")
const express = require("express")
const pool = require("../config/db")
const router = express.Router()

// for signup
router.post("/signup", async(req, res) => {
    const {full_name, email, password} = req.body;

    const QUERY = `INSERT INTO users(full_name, email, password) VALUES($1, $2, $3) RETURNING full_name, email`

    if (!email || !password || !full_name) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const emailLower = email.toLowerCase();
    console.log(pool)

    try{
        const checkUser = await pool.query("SELECT * FROM users WHERE email = $1", [emailLower]);

        if (checkUser.rows.length > 0) {
        return res.status(400).json({ message: "Email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const VALUES = [full_name, emailLower, hashedPassword];

        const result = await pool.query(QUERY, VALUES);
        return res.status(201).json(result.rows[0])

    } catch(error){
        return res.status(500).json({message: error.message})

    }
})

// for login
router.post("/login", async(req, res) => {
    const {email, password} = req.body;
    const emailLower = email.toLowerCase();
    try{
        const QUERY = `SELECT * FROM users WHERE email = $1`;

        const result = await pool.query(QUERY, [emailLower]);
        if(result.rows.length === 0){
            return res.status(400).json({message: "User not found"})
        }

        const user = result.rows[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch){
            return res.status(400).json({message: "Invalid email or password"});
        }
        return res.status(200).json({message:"Login successful",
            user: {
                id: user.id,
                email: user.email
            }});

    } catch(error){
        return res.status(500).json({message: error.message})
    }
})

module.exports = router;