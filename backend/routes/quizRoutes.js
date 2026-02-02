const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const { generateQuiz } = require("../controllers/quizController");
const Quiz = require("../models/Quiz");

// Generate quiz
router.post("/generate", protect, generateQuiz);

// Fetch quiz by ID (REQUIRED)
router.get("/:id", protect, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
