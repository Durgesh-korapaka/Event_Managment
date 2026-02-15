import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🎉</span>
          <span className="brand-text">EventHub</span>
        </Link>
        
        <div className="navbar-menu">
          <Link to="/" className="nav-link">
            <span className="nav-icon">🎪</span>
            Events
          </Link>

          {token ? (
            <>
              <Link to="/dashboard" className="nav-link">
                <span className="nav-icon">📊</span>
                Dashboard
              </Link>
              <button onClick={logout} className="nav-logout-btn">
                <span className="logout-icon">🚪</span>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                <span className="nav-icon">🔓</span>
                Login
              </Link>
              <Link to="/register" className="nav-link nav-link-register">
                <span className="nav-icon">✍️</span>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;