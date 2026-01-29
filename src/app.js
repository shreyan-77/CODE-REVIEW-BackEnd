const express = require("express");
const cors = require("cors");

const app = express();

// ✅ Allow frontend origin
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

const aiRoutes = require("./routes/ai.routes");
app.use("/api/ai", aiRoutes);

app.get("/", (req, res) => {
  res.send("Server is running");
});

module.exports = app;
