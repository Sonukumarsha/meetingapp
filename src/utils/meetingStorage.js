
const STORAGE_KEY = "meetconnect_meetings";

// Get all saved meetings
export const getMeetings = () => {
  const meetings = localStorage.getItem(STORAGE_KEY);

  return meetings ? JSON.parse(meetings) : [];
};

// Create a new meeting
export const createMeeting = () => {
  const meetings = getMeetings();

  let meetingId;

  // Generate a unique meeting ID
  do {
    meetingId =
      "MEET-" + Math.random().toString(36).substring(2, 8).toUpperCase();
  } while (meetings.some((meeting) => meeting.id === meetingId));

  const newMeeting = {
    id: meetingId,
    createdAt: new Date().toISOString(),
  };

  // Save meeting in localStorage
  meetings.push(newMeeting);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(meetings));

  return newMeeting;
};

// Check whether a meeting exists
export const meetingExists = (meetingId) => {
  const meetings = getMeetings();

  return meetings.some(
    (meeting) => meeting.id === meetingId.trim().toUpperCase()
  );
};
