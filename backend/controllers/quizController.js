const axios = require("axios");
const Quiz = require("../models/Quiz");

const generateQuiz = async (req, res) => {
  const { difficulty, count } = req.body;

  try {
    const response = await axios.get(
      `https://opentdb.com/api.php?amount=${count}&difficulty=${difficulty.toLowerCase()}&type=multiple`
    );

    const questions = response.data.results.map((q) => {
      const options = [...q.incorrect_answers, q.correct_answer];

      return {
        question: q.question,
        options: options.sort(() => Math.random() - 0.5),
        correctAnswer: q.correct_answer
      };
    });

    const quiz = await Quiz.create({
      topic: "General Knowledge",
      difficulty,
      questions
    });

    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: "Failed to generate quiz" });
  }
};

module.exports = { generateQuiz };
