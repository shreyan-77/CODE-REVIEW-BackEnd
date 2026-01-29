const express = require("express");
const router = express.Router();
const { reviewCode } = require("../services/ai.service");

router.post("/review-code", async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ error: "Code is required" });
    }

    const review = await reviewCode(code);

    res.json({
      review
    });
  } catch (error) {
    console.error("AI ERROR:", error);
    res.status(500).json({ error: "AI review failed" });
  }
});

module.exports = router;
