require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

// Middleware - CORS must come first
app.use(cors());
app.use(express.json());

// DB connect
require("./db");

// Routes
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

const projectRoutes = require("./routes/project");
app.use("/api/projects", projectRoutes);

const taskRoutes = require("./routes/task");
app.use("/api/tasks", taskRoutes);

const dashboardRoutes = require("./routes/dashboard");
app.use("/api/dashboard", dashboardRoutes);

// Protected route
const verifyToken = require("./middleware/auth");

app.get("/api/protected", verifyToken, (req, res) => {
  res.json({
    msg: "Protected route working",
    user: req.user
  });
});

// Health check
app.get("/", (req, res) => {
  res.send("API running");
});

// Use dynamic port from environment or default to 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
