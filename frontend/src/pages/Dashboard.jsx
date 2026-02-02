import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [difficulty, setDifficulty] = useState("Easy");
  const [count, setCount] = useState(5);
  const navigate = useNavigate();

  const generateQuiz = async () => {
    try {
      const { data } = await API.post("/quiz/generate", {
        difficulty,
        count
      });
      navigate(`/quiz/${data._id}`);
    } catch (error) {
      alert("Failed to generate quiz");
    }
  };

  return (
    <div className="container">
      <h2>Generate Quiz</h2>

      <label>Difficulty</label>
      <select
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
      >
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select>

      <label>Number of Questions</label>
      <input
        type="number"
        min="1"
        max="20"
        value={count}
        onChange={(e) => setCount(e.target.value)}
      />

      <button onClick={generateQuiz}>Generate Quiz</button>
    </div>
  );
};

export default Dashboard;
