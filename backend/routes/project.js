const express = require("express");
const router = express.Router();
const pool = require("../db");
const verifyToken = require("../middleware/auth");
const checkRole = require("../middleware/role");

// CREATE PROJECT (admin only)
router.post("/", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    const { name } = req.body;

    const project = await pool.query(
      "INSERT INTO projects(name, created_by) VALUES($1,$2) RETURNING *",
      [name, req.user.id]
    );

    res.json(project.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
