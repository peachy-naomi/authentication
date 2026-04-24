const express = require("express");
const  pool  = require("../config/db");
const router = express.Router();


// Post into student table
router.post("/", async (req, res) => {
    const { full_name, email} = req.body;

        const QUERY = `
            INSERT INTO students (full_name, email)
            VALUES ($1, $2)
            RETURNING full_name, email
        `;

        const VALUES = [full_name, email];
        // console.log(pool)
        try{
            const result = await pool.query(QUERY, VALUES);
            return res.status(201).json(result.rows[0]);
        } catch(error){
            return res.status(500).json({message: error.message});
        }

});

// Get all student information
router.get("/", async (req, res) => {

        const QUERY = `SELECT * FROM students`;
        // console.log(pool)
        try{
            const result = await pool.query(QUERY);
            return res.status(200).json(result.rows);
        } catch(error){
            return res.status(500).json({message: error.message});
        }

});

// Get per student information
router.get("/:id", async (req, res) => {
        const {id} = req.params;

        const QUERY = `SELECT * FROM students WHERE student_id = $1`;
        const VALUES = [id]
        // console.log(pool)
        try{
            const result = await pool.query(QUERY, VALUES);

            if (result.rows.length === 0){
                return res.status(404).json({message: "Student not found"});
            }
            return res.status(200).json(result.rows[0])
        } catch(error){
            return res.status(500).json({message: error.message});
        }

});

// Delete a student record
router.delete("/:id", async (req, res) => {
    const {id} = req.params;
    const QUERY =  `DELETE FROM students WHERE student_id = $1`;
    const VALUES = [id];

    try{
        const result = await pool.query(QUERY, VALUES);

        if (result.rowCount === 0){
            return res.status(404).json({message:"Student not found"});
        }
        return res.status(200).json({message:"Student deleted successfully"});

    } catch(error){
        return res.status(500).json({ message: error.message });
    }
})

module.exports = router;