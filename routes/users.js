// console.log("Users route loaded");

const express = require("express");
const  pool  = require("../config/db");
const router = express.Router();

// Get all users information
router.get("/", async (req, res) => {

        const QUERY = `SELECT * FROM users`;
        // console.log(pool)
        try{
            const result = await pool.query(QUERY);
            return res.status(200).json(result.rows);
        } catch(error){
            return res.status(500).json({message: error.message});
        }

});

// Get per user information
router.get("/:id", async (req, res) => {
        const {id} = req.params;

        const QUERY = `SELECT * FROM users WHERE user_id = $1`;
        const VALUES = [id]
        // console.log(pool)
        try{
            const result = await pool.query(QUERY, VALUES);

            if (result.rows.length === 0){
                return res.status(404).json({message: "User not found"});
            }
            return res.status(200).json(result.rows[0])
        } catch(error){
            return res.status(500).json({message: error.message});
        }

});

// Delete a student record
router.delete("/:id", async (req, res) => {
    const {id} = req.params;
    const QUERY =  `DELETE FROM users WHERE user_id = $1`;
    const VALUES = [id];

    try{
        const result = await pool.query(QUERY, VALUES);

        if (result.rowCount === 0){
            return res.status(404).json({message:"User not found"});
        }
        return res.status(200).json({message:"User deleted successfully"});

    } catch(error){
        return res.status(500).json({ message: error.message });
    }
})

module.exports = router;