// Navbar.jsx

import React from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import "../css/navbar.css";

function Navbar({
  toggleTheme,
}) {

  const navigate =
  useNavigate();

  /* TOKEN */

  const token =

  localStorage.getItem(
    "token"
  );

  /* LOGOUT */

  const handleLogout = () => {

    localStorage.removeItem(
      "token"
    );

    navigate("/login");

  };

  return (

    <nav className="navbar">

      <div className="logo">

        AI Interview

      </div>

      <ul className="nav-links">

        <li>

          <Link to="/">
            Home
          </Link>

        </li>

        {

          token

          ?

          <>

            <li>

              <Link to="/dashboard">

                Dashboard

              </Link>

            </li>

            <li>

              <button
                className="logout-btn"
                onClick={handleLogout}
              >

                Logout

              </button>

            </li>

          </>

          :

          <>

            <li>

              <Link to="/login">

                Login

              </Link>

            </li>

            <li>

              <Link to="/signup">

                Signup

              </Link>

            </li>

          </>

        }

      </ul>

      {/* THEME BUTTON */}

      <button
        className="theme-btn"
        onClick={() => toggleTheme()}
      >

        🌗

      </button>

    </nav>

  );

}

export default Navbar;