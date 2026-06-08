import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import questions from "../data/questions";
import Timer from "../components/Timer";
import QuestionCard from "../components/QuestionCard";
import Navbar from "../components/Navbar";

function Exam() {
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === 1) {
          clearInterval(interval);
          submitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleAnswerSelect = (option) => {
    setAnswers({
      ...answers,
      [currentQuestion]: option,
    });
  };

  const calculateScore = () => {
    let score = 0;

    questions.forEach((question, index) => {
      if (answers[index] === question.answer) {
        score++;
      }
    });

    return score;
  };

  const submitExam = () => {
    const score = calculateScore();

    localStorage.setItem("score", score);
    localStorage.setItem("totalQuestions", questions.length);

    navigate("/result");
  };

  return (
    <>
      <Navbar />

      <div className="exam-container">

        <div className="exam-header">
          <h2>
            Question {currentQuestion + 1} / {questions.length}
          </h2>

          <Timer timeLeft={timeLeft} />
        </div>

        <QuestionCard
          question={questions[currentQuestion]}
          selectedAnswer={answers[currentQuestion]}
          onAnswerSelect={handleAnswerSelect}
        />

        <div className="exam-buttons">
          <button
            disabled={currentQuestion === 0}
            onClick={() =>
              setCurrentQuestion(currentQuestion - 1)
            }
          >
            Previous
          </button>

          {currentQuestion < questions.length - 1 ? (
            <button
              onClick={() =>
                setCurrentQuestion(currentQuestion + 1)
              }
            >
              Next
            </button>
          ) : (
            <button
              className="submit-btn"
              onClick={submitExam}
            >
              Submit Exam
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default Exam;