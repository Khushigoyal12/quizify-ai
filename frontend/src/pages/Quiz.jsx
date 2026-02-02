import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

const Quiz = () => {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      const { data } = await API.get(`/quiz/${id}`);
      setQuiz(data);
    };
    fetchQuiz();
  }, [id]);

  const selectAnswer = (qIndex, option) => {
    setAnswers({ ...answers, [qIndex]: option });
  };

  const submitQuiz = async () => {
    try {
      const { data } = await API.post("/attempt/submit", {
        quizId: id,
        answers
      });
      setResult(data);
    } catch (error) {
      alert("Submission failed");
    }
  };

  if (!quiz) return <p>Loading...</p>;

  return (
    <div className="container">
      <h2>{quiz.topic} Quiz</h2>

      {quiz.questions.map((q, index) => (
        <div key={index}>
          <p><b>{index + 1}. {q.question}</b></p>

          {q.options.map((opt, i) => (
            <label key={i} style={{ display: "block" }}>
              <input
                type="radio"
                name={`q-${index}`}
                onChange={() => selectAnswer(index, opt)}
              />{" "}
              {opt}
            </label>
          ))}
        </div>
      ))}

      <button onClick={submitQuiz}>Submit Quiz</button>

      {result && (
  <div>
    <h3>
      Score: {result.score} / {result.total}
    </h3>

    {result.detailedResult.map((r, index) => (
      <div key={index}>
        <p><b>{index + 1}. {r.question}</b></p>

        <p
          style={{
            color: r.isCorrect ? "green" : "red"
          }}
        >
          Your Answer: {r.selectedAnswer || "Not Answered"}
        </p>

        {!r.isCorrect && (
          <p style={{ color: "green" }}>
            Correct Answer: {r.correctAnswer}
          </p>
        )}
      </div>
    ))}
  </div>
)}
    </div>
  );
};

export default Quiz;
