import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearAuthSession, getStoredAuth } from "../../../services/auth";
import "./Navbar.css";

function Navbar() {
  const [auth, setAuth] = useState(getStoredAuth());
  const navigate = useNavigate();

  useEffect(() => {
    setAuth(getStoredAuth());
  }, []);

  const handleLogout = () => {
    clearAuthSession();
    setAuth({ token: null, user: null });
    navigate("/");
  };

  return (
    <nav className="navbar">

      <div className="logo">
        NyumbaHub
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/properties">Properties</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>

      </ul>

      <div className="buttons">

        {auth.user ? (
          <>
            {auth.user.role === 'admin' ? (
              <Link to="/admin" className="login-btn">
                Admin
              </Link>
            ) : null}
            <span className="welcome-text">Hi, {auth.user.fullName}</span>
            <button className="register-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="register-btn">
              Register
            </Link>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;