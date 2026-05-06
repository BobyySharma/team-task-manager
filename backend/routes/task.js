const express = require("express");
const router = express.Router();
const pool = require("../db");
const verifyToken = require("../middleware/auth");
const checkRole = require("../middleware/role");

// CREATE TASK (admin only)
router.post("/", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    const { title, description, assigned_to, project_id, deadline } = req.body;

    const task = await pool.query(
      `INSERT INTO tasks(title, description, assigned_to, project_id, deadline)
       VALUES($1,$2,$3,$4,$5) RETURNING *`,
      [title, description, assigned_to, project_id, deadline]
    );

    res.json(task.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// GET TASKS
router.get("/", verifyToken, async (req, res) => {
  try {
    let tasks;

    if (req.user.role === "admin") {
      tasks = await pool.query("SELECT * FROM tasks");
    } else {
      tasks = await pool.query(
        "SELECT * FROM tasks WHERE assigned_to=$1",
        [req.user.id]
      );
    }

    res.json(tasks.rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// UPDATE STATUS
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const { status } = req.body;

    const task = await pool.query(
      "UPDATE tasks SET status=$1 WHERE id=$2 RETURNING *",
      [status, req.params.id]
    );

    res.json(task.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
