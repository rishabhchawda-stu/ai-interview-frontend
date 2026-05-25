// Home.jsx

import React from "react";

import {
  useNavigate,
} from "react-router-dom";

import Navbar from
"../components/Navbar";

import "../css/home.css";

function Home({
  toggleTheme,
}) {

  const navigate =
  useNavigate();

  /* START INTERVIEW */

  const startInterview = () => {

    const token =

    localStorage.getItem(
      "token"
    );

    if(token){

      navigate("/dashboard");

    }

    else{

      navigate("/login");

    }

  };

  return (

    <div className="home">

      <Navbar
        toggleTheme={toggleTheme}
      />

      {/* HERO SECTION */}

      <div className="hero">

        <h1>

          Crack Your

          <span>
            {" "}Dream Interview
          </span>

        </h1>

        <p>

          Practice AI-powered mock
          interviews, improve your
          communication skills, and
          get detailed feedback to
          land your dream job.

        </p>

        {/* HERO BUTTONS */}

        <div className="hero-buttons">

          <button

            className="start-btn"

            onClick={startInterview}

          >

            Start Interview

          </button>

          <button

  className="demo-btn"

  onClick={() =>

    window.open(

      "https://www.youtube.com/watch?v=Ke90Tje7VS0",

      "_blank"

    )

  }

>

  Watch Demo

</button>

        </div>

      </div>

      {/* FEATURES */}

      <div className="features">

        <div className="feature-card">

          <h2>
            AI Mock Interviews
          </h2>

          <p>

            Practice with realistic
            AI-generated interview
            questions.

          </p>

        </div>

        <div className="feature-card">

          <h2>
            Instant Feedback
          </h2>

          <p>

            Get performance analysis
            and improve communication
            skills.

          </p>

        </div>

        <div className="feature-card">

          <h2>
            Track Progress
          </h2>

          <p>

            Monitor interview scores
            and growth analytics.

          </p>

        </div>

      </div>

      {/* WHY CHOOSE US */}

      <div className="choose-section">

        <h1>
          Why Choose Us ?
        </h1>

        <div className="choose-container">

          <div className="choose-box">

            <h2>
              Real Interview Experience
            </h2>

            <p>

              Experience realistic AI
              interviews similar to
              top tech companies.

            </p>

          </div>

          <div className="choose-box">

            <h2>
              Smart Analytics
            </h2>

            <p>

              Track performance,
              strengths and weak
              areas with analytics.

            </p>

          </div>

          <div className="choose-box">

            <h2>
              AI Feedback
            </h2>

            <p>

              Get intelligent feedback
              to improve your answers
              and confidence.

            </p>

          </div>

        </div>

      </div>

      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-content">

          <h2>
            AI Interview Platform
          </h2>

          <p>

            Practice smarter,
            improve faster,
            and crack your dream
            job interviews with AI.

          </p>

          <div className="footer-links">

            <a href="/">
              Home
            </a>

            <a href="/login">
              Login
            </a>

            <a href="/signup">
              Signup
            </a>

          </div>

          <h4>
            © 2026 AI Interview Platform
          </h4>

        </div>

      </footer>

    </div>

  );

}

export default Home;