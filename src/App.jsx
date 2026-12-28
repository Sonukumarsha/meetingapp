import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import JoinMeeting from "./pages/JoinMeeting";
import MeetingRoom from "./pages/MeetingRoom";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/join" element={<JoinMeeting />} />

        <Route
          path="/join/:meetingId"
          element={<JoinMeeting />}
        />

        <Route
          path="/meeting/:meetingId"
          element={<MeetingRoom />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
