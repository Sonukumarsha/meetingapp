
import { Link, useParams, useSearchParams, Navigate } from "react-router-dom";
import { meetingExists } from "../utils/meetingStorage";

function MeetingRoom() {
  const { meetingId } = useParams();
  const [searchParams] = useSearchParams();

  const name = searchParams.get("name");

  // Check if the meeting exists
  if (!meetingExists(meetingId)) {
    return <Navigate to="/join" replace />;
  }

  // Check participant name
  if (!name || !name.trim()) {
    return <Navigate to={`/join/${meetingId}`} replace />;
  }

  return (
    <div className="room-page">
      <div className="room-card">
        <div className="room-success">✓</div>

        <span className="tag">MEETING JOINED</span>

        <h1>Welcome, {name}!</h1>

        <p>You have successfully joined the meeting.</p>

        <div className="room-details">
          <div>
            <span>Meeting ID</span>
            <strong>{meetingId}</strong>
          </div>

          <div>
            <span>Participant Name</span>
            <strong>{name}</strong>
          </div>

          <div>
            <span>Status</span>
            <strong className="joined-status">● Joined</strong>
          </div>
        </div>

        <p className="room-note">
          You are now in the meeting room.
          Video calling is not included in this demo.
        </p>

        <Link to="/" className="secondary-btn">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default MeetingRoom;
