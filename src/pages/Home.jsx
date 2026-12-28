
import { useState } from "react";
import { Link } from "react-router-dom";
import { createMeeting } from "../utils/meetingStorage";

function Home() {
  const [meeting, setMeeting] = useState(null);
  const [copied, setCopied] = useState(false);

  // Create a new meeting
  const handleCreateMeeting = () => {
    const newMeeting = createMeeting();

    const meetingLink =
      `${window.location.origin}/join/${newMeeting.id}`;

    setMeeting({
      ...newMeeting,
      link: meetingLink,
    });

    setCopied(false);
  };

  // Copy meeting link
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(meeting.link);
      setCopied(true);
    } catch {
      alert("Unable to copy the link. Please copy it manually.");
    }
  };

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="tag">SIMPLE MEETINGS. EASY CONNECTIONS.</span>

          <h1>
            Connect with people,
            <span> anytime, anywhere.</span>
          </h1>

          <p>
            Create a meeting and share the link with others.
            Join an existing meeting using your meeting ID.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={handleCreateMeeting}
            >
              + Create Meeting
            </button>

            <Link to="/join" className="secondary-btn">
              Join Meeting
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-icon">M</div>
            <h2>MeetConnect</h2>
            <p>Your meeting starts here.</p>
            <div className="visual-status">
              ● Ready to connect
            </div>
          </div>
        </div>
      </section>

      {meeting && (
        <section className="created-card">
          <div className="success-icon">✓</div>

          <h2>Meeting Created Successfully!</h2>

          <p>Your meeting is ready. Share the link with participants.</p>

          <div className="meeting-info">
            <label>Meeting ID</label>
            <strong>{meeting.id}</strong>
          </div>

          <div className="meeting-info">
            <label>Meeting Link</label>
            <div className="link-box">
              <span>{meeting.link}</span>
            </div>
          </div>

          <div className="created-actions">
            <button
              className="primary-btn"
              onClick={handleCopyLink}
            >
              {copied ? "✓ Link Copied" : "Copy Link"}
            </button>

            <Link
              to={`/join/${meeting.id}`}
              className="secondary-btn"
            >
              Join Now
            </Link>
          </div>
        </section>
      )}

      <section className="features" id="about">
        <h2>Simple and easy meetings</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">✚</div>
            <h3>Create Meeting</h3>
            <p>Create a new meeting with a unique meeting ID.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">↗</div>
            <h3>Share Meeting</h3>
            <p>Copy and share your meeting link with others.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✓</div>
            <h3>Join Meeting</h3>
            <p>Enter your name and meeting ID to join.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
