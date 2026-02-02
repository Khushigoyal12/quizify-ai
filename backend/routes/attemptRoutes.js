const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  submitAttempt,
  getLeaderboard
} = require("../controllers/attemptController");

router.post("/submit", protect, submitAttempt);
router.get("/leaderboard", getLeaderboard);

module.exports = router;
