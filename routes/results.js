const express = require("express");
const  pool  = require("../config/db");
const router = express.Router();


// Post into result table
router.post("/", async (req, res) => {
    const {student_id, subject, score, grade} = req.body;

        const QUERY = `
            INSERT INTO results (student_id, subject, score, grade)
            VALUES ($1, $2, $3, $4)
            RETURNING student_id, subject, score, grade
        `;

        const VALUES = [student_id, subject, score, grade];
        // console.log(pool)
        try{
            const result = await pool.query(QUERY, VALUES);
            return res.status(201).json(result.rows[0]);
        } catch(error){
            return res.status(500).json({message: error.message});
        }

});

// Get all result information
router.get("/", async (req, res) => {

        const QUERY = `SELECT * FROM results`;
        // console.log(pool)
        try{
            const result = await pool.query(QUERY);
            return res.status(200).json(result.rows);
        } catch(error){
            return res.status(500).json({message: error.message});
        }

});

// Get per student result information
router.get("/:id", async (req, res) => {
        const {id} = req.params;

        const QUERY = `SELECT * FROM results WHERE result_id = $1`;
        const VALUES = [id]
        // console.log(pool)
        try{
            const result = await pool.query(QUERY, VALUES);

            if (result.rows.length === 0){
                return res.status(404).json({message: "Result not found"});
            }
            return res.status(200).json(result.rows[0])
        } catch(error){
            return res.status(500).json({message: error.message});
        }

});

// Delete a result record
router.delete("/:id", async (req, res) => {
    const {id} = req.params;
    const QUERY =  `DELETE FROM results WHERE result_id = $1`;
    const VALUES = [id];

    try{
        const result = await pool.query(QUERY, VALUES);

        if (result.rowCount === 0){
            return res.status(404).json({message:"Result not found"});
        }
        return res.status(200).json({message:"Result deleted successfully"});

    } catch(error){
        return res.status(500).json({ message: error.message });
    }
});

// Put route to update a result
router.put("/:id", async (req, res) => {
    const {id} = req.params;
    const {subject, score, grade} = req.body;

        const QUERY = `UPDATE results SET subject = $1, score = $2, grade = $3 WHERE result_id = $4 RETURNING *`
        const VALUES = [subject, score, grade, id]

        try{
        const result = await pool.query(QUERY, VALUES);
            if (result.rowCount === 0){
                return res.status(404).json({message: "Record not found"})
            }
                return res.status(200).json(result.rows[0])
        
        } catch(error){
            return res.status(500).json({message: error.message })
        }
})

module.exports = router;