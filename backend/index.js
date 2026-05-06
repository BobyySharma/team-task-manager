require("dotenv").config();

const express = require("express");
const app = express();
const authRoutes = require("./routes/auth");
console.log("Auth routes loaded");

// DB connect
require("./db");

app.use(express.json());

app.use("/api/auth", authRoutes);

const projectRoutes = require("./routes/project");
app.use("/api/projects", projectRoutes);

const taskRoutes = require("./routes/task");
app.use("/api/tasks", taskRoutes);

const dashboardRoutes = require("./routes/dashboard");
app.use("/api/dashboard", dashboardRoutes);

const verifyToken = require("./middleware/auth");
console.log("Protected route loaded");

app.get("/api/protected", verifyToken, (req, res) => {
  res.json({
    msg: "Protected route working",
    user: req.user
  });
});

app.get("/", (req, res) => {
    res.send("API running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});

