import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Result() {
  const navigate = useNavigate();

  const score = Number(localStorage.getItem("score")) || 0;
  const totalQuestions =
    Number(localStorage.getItem("totalQuestions")) || 10;

  const percentage = Math.round(
    (score / totalQuestions) * 100
  );

  const status = percentage >= 40 ? "PASS" : "FAIL";

  return (
    <>
      <Navbar />

      <div className="result-page">
        <div className="result-card">

          <h1>Exam Completed</h1>

          <div className="result-grid">

            <div className="result-box">
              <h3>Total Questions</h3>
              <p>{totalQuestions}</p>
            </div>

            <div className="result-box">
              <h3>Correct Answers</h3>
              <p>{score}</p>
            </div>

            <div className="result-box">
              <h3>Wrong Answers</h3>
              <p>{totalQuestions - score}</p>
            </div>

            <div className="result-box">
              <h3>Percentage</h3>
              <p>{percentage}%</p>
            </div>

          </div>

          <h2
            className={
              status === "PASS"
                ? "pass-status"
                : "fail-status"
            }
          >
            {status}
          </h2>

          <button
            className="home-btn"
            onClick={() => navigate("/dashboard")}
          >
            Back To Dashboard
          </button>

        </div>
      </div>
    </>
  );
}

export default Result;