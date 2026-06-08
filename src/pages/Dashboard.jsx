import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="dashboard-card">
          <h1>Welcome, {user}</h1>

          <h2>Exam Instructions</h2>

          <ul>
            <li>Total Questions: 10</li>
            <li>Each Question Carries 1 Mark</li>
            <li>No Negative Marking</li>
            <li>Exam Duration: 5 Minutes</li>
            <li>Auto Submit When Time Ends</li>
          </ul>

          <button
            className="start-btn"
            onClick={() => navigate("/exam")}
          >
            Start Exam
          </button>
        </div>
      </div>
    </>
  );
}

export default Dashboard;