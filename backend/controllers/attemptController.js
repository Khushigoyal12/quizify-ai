const Attempt = require("../models/Attempt");
const Quiz = require("../models/Quiz");

// Submit quiz & calculate score
exports.submitAttempt = async (req, res) => {
  const { quizId, answers } = req.body;

  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    return res.status(404).json({ message: "Quiz not found" });
  }

  let score = 0;

  const detailedResult = quiz.questions.map((q, index) => {
    const selected = answers[index];
    const isCorrect = selected === q.correctAnswer;

    if (isCorrect) score++;

    return {
      question: q.question,
      selectedAnswer: selected,
      correctAnswer: q.correctAnswer,
      isCorrect
    };
  });

  await Attempt.create({
    userId: req.user.id,
    quizId,
    score
  });

  res.json({
    score,
    total: quiz.questions.length,
    detailedResult
  });
};


// Leaderboard
exports.getLeaderboard = async (req, res) => {
  const leaderboard = await Attempt.find()
    .sort({ score: -1 })
    .limit(10)
    .populate("userId", "name");

  res.json(leaderboard);
};
