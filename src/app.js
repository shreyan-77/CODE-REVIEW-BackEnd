const express = require("express");
const cors = require("cors");

const app = express();

/**
 * ✅ Allowed Frontend Origins
 * - Local Development
 * - Production (Vercel)
 */
const allowedOrigins = [
  "http://localhost:5173",
  "https://codereviewer-omega.vercel.app"
];

/**
 * ✅ CORS Configuration (NO ERRORS)
 */
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (Postman, curl, server-to-server)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("CORS not allowed for this origin"), false);
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
  })
);

// ✅ Handle preflight requests explicitly
app.options("*", cors());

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
