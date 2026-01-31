const express = require("express");
const cors = require("cors");

const app = express();

/**
 * ✅ Allowed Frontend Origins
 */
const allowedOrigins = [
  "http://localhost:5173",
  "https://codereviewer-omega.vercel.app"
];

/**
 * ✅ CORS Configuration (FIXED)
 */
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow non-browser requests (Postman, curl)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS not allowed"), false);
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(express.json());

/**
 * ✅ Routes
 */
const aiRoutes = require("./routes/ai.routes");
app.use("/api/ai", aiRoutes);

/**
 * ✅ Health Check
 */
app.get("/", (req, res) => {
  res.status(200).send("Server is running 🚀");
});

module.exports = app;
