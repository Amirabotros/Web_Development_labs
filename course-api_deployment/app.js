const express = require("express");
const cors = require("cors");
const courseRouter = require("./routes/courseRouter");

const app = express();

app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));

app.get("/", (req, res) => res.send("Course Management API is running"));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/courses", courseRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

module.exports = app;