
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { meetingExists } from "../utils/meetingStorage";

function JoinMeeting() {
  const { meetingId } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [id, setId] = useState(meetingId || "");
  const [error, setError] = useState("");

  const handleJoinMeeting = (e) => {
    e.preventDefault();

    // Check name
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    // Check meeting ID
    if (!id.trim()) {
      setError("Please enter a Meeting ID.");
      return;
    }

    // Check whether meeting exists
    if (!meetingExists(id)) {
      setError("Meeting not found. Please check the Meeting ID.");
      return;
    }

    setError("");

    // Navigate to meeting page
    navigate(
      `/meeting/${id.trim().toUpperCase()}?name=${encodeURIComponent(name.trim())}`
    );
  };

  return (
    <div className="join-page">
      <div className="join-card">
        <div className="join-icon">↗</div>

        <h1>Join a Meeting</h1>

        <p>Enter your details to join an existing meeting.</p>

        <form onSubmit={handleJoinMeeting}>
          <div className="form-group">
            <label>Your Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Meeting ID</label>

            <input
              type="text"
              placeholder="Enter meeting ID"
              value={id}
              onChange={(e) => setId(e.target.value)}
            />
          </div>

          {error && (
            <div className="error-message">
              ⚠ {error}
            </div>
          )}

          <button type="submit" className="primary-btn full-btn">
            Join Meeting →
          </button>
        </form>

        <p className="back-text">
          <a href="/">← Back to Home</a>
        </p>
      </div>
    </div>
  );
}

export default JoinMeeting;
