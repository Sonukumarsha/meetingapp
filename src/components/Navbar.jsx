

import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">M</span>
        MeetConnect
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="#about">About</a>
      </div>
    </nav>
  );
}

export default Navbar;
