import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import "./welcome.css";
import { Link } from "react-router-dom";
export default function Welcome() {
  const navigate = useNavigate();
  return (
    <div className="welcome-container">
      <div className="welcome-box">
        <h1>🏛️ JanVoice Portal</h1>

        <p>
          Government Grievance Reporting System.<br />
          Report local issues and track status easily.
        </p>

        <ul>
          <li>📸 Upload Photos</li>
          <li>📍 Location Tracking</li>
          <li>📊 Complaint Monitoring</li>
          <li>🏛️ Admin Control</li>
        </ul>
        <button  onClick={() => navigate("/user-login")}>User Login</button>
          
       
      </div>
    </div>
  );
}