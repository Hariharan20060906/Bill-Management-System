import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        padding: "15px",
        background: "#222",
      }}
    >
      <Link to="/dashboard" style={{ color: "white", marginRight: "20px" }}>
        Dashboard
      </Link>

      <Link to="/upload" style={{ color: "white", marginRight: "20px" }}>
        Upload Bill
      </Link>

      <Link to="/history" style={{ color: "white", marginRight: "20px" }}>
        History
      </Link>

      <Link to="/analytics" style={{ color: "white" }}>
        Analytics
      </Link>
    </nav>
  );
}

export default Navbar;