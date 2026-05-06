const express = require("express");
const router = express.Router();
const pool = require("../db");
const verifyToken = require("../middleware/auth");

router.get("/", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;

    let total, completed, pending, overdue;

    if (role === "admin") {
      total = await pool.query("SELECT COUNT(*) FROM tasks");
      completed = await pool.query("SELECT COUNT(*) FROM tasks WHERE status='done'");
      pending = await pool.query("SELECT COUNT(*) FROM tasks WHERE status!='done'");
      overdue = await pool.query("SELECT COUNT(*) FROM tasks WHERE deadline < NOW() AND status!='done'");
    } else {
      total = await pool.query("SELECT COUNT(*) FROM tasks WHERE assigned_to=$1", [userId]);
      completed = await pool.query("SELECT COUNT(*) FROM tasks WHERE assigned_to=$1 AND status='done'", [userId]);
      pending = await pool.query("SELECT COUNT(*) FROM tasks WHERE assigned_to=$1 AND status!='done'", [userId]);
      overdue = await pool.query("SELECT COUNT(*) FROM tasks WHERE assigned_to=$1 AND deadline < NOW() AND status!='done'", [userId]);
    }

    res.json({
      total: total.rows[0].count,
      completed: completed.rows[0].count,
      pending: pending.rows[0].count,
      overdue: overdue.rows[0].count
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
