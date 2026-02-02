import React, { useEffect, useState } from "react";
import API from "../services/api";

const Leaderboard = () => {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const { data } = await API.get("/attempt/leaderboard");
        setScores(data);
      } catch (error) {
        alert("Failed to load leaderboard");
      }
    };
    fetchLeaderboard();
  }, []);

  const getMedal = (index) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return index + 1;
  };

  return (
    <div className="container">
      <h2>🏆 Leaderboard</h2>

      {scores.length === 0 && <p>No attempts yet</p>}

      {scores.map((item, index) => (
        <div
          key={item._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px",
            margin: "10px 0",
            background:
              index < 3 ? "#eef2ff" : "#f9fafb",
            borderRadius: "6px"
          }}
        >
          <span>
            <b>{getMedal(index)}</b>{" "}
            {item.userId?.name || "Anonymous"}
          </span>

          <span>
            Score: <b>{item.score}</b>
          </span>
        </div>
      ))}
    </div>
  );
};

export default Leaderboard;
