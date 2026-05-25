// Dashboard.jsx

import React,
{
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import Navbar from
"../components/Navbar";

import "../css/dashboard.css";

import API from
"../utils/api";

function Dashboard({
  toggleTheme,
}) {

  const navigate =
  useNavigate();

  const [user, setUser] =
  useState(null);

  /* CATEGORY */

  const [category,
  setCategory] =
  useState("mixed");

  /* DIFFICULTY */

  const [difficulty,
  setDifficulty] =
  useState("easy");

  /* ACTIVE SECTION */

  const [activeSection,
  setActiveSection] =

  useState("overview");

  /* PASSWORD STATES */

  const [oldPassword,
  setOldPassword] =
  useState("");

  const [newPassword,
  setNewPassword] =
  useState("");

  const [message,
  setMessage] =
  useState("");

  /* USER HISTORY */

  const userEmail =

  localStorage.getItem(
    "userEmail"
  );

  const historyKey =

  `history_${userEmail}`;

  const history =

  JSON.parse(
    localStorage.getItem(
      historyKey
    )
  ) || [];

  /* FETCH PROFILE */

  useEffect(() => {

    const fetchProfile =
    async () => {

      try{

        const token =

        localStorage.getItem(
          "token"
        );

        const res =

        await API.get(
          "/users/profile",
          {
            headers:{
              authorization:
              token,
            },
          }
        );

        setUser(res.data);

      }

      catch(error){

        console.log(error);

      }

    };

    fetchProfile();

  }, []);

  /* CHANGE PASSWORD */

  const handlePasswordChange =
  async () => {

    try{

      const token =

      localStorage.getItem(
        "token"
      );

      const res =

      await API.put(

        "/users/change-password",

        {

          oldPassword,

          newPassword,

        },

        {

          headers:{
            authorization:
            token,
          },

        }

      );

      setMessage(
        res.data.message
      );

      setOldPassword("");

      setNewPassword("");

    }

    catch(error){

      setMessage(

        error.response?.data
        ?.message

      );

    }

  };

  return (

    <div className="dashboard-page">

      <Navbar
        toggleTheme={toggleTheme}
      />

      <div className="dashboard-container">

        {/* SIDEBAR */}

        <div className="sidebar">

          <h2>
            Dashboard
          </h2>

          <ul>

            <li

              className={
                activeSection ===
                "overview"
                ?
                "active"
                :
                ""
              }

              onClick={() =>

                setActiveSection(
                  "overview"
                )

              }

            >

              Overview

            </li>

            <li

              className={
                activeSection ===
                "interviews"
                ?
                "active"
                :
                ""
              }

              onClick={() =>

                setActiveSection(
                  "interviews"
                )

              }

            >

              Interviews

            </li>

            <li

              className={
                activeSection ===
                "analytics"
                ?
                "active"
                :
                ""
              }

              onClick={() =>

                setActiveSection(
                  "analytics"
                )

              }

            >

              Analytics

            </li>

            <li

              className={
                activeSection ===
                "settings"
                ?
                "active"
                :
                ""
              }

              onClick={() =>

                setActiveSection(
                  "settings"
                )

              }

            >

              Settings

            </li>

          </ul>

        </div>

        {/* MAIN CONTENT */}

        <div className="dashboard-content">

          <h1>

            Welcome {

              user?.name

            } 👋

          </h1>

          <p className="email-text">

            {

              user?.email

            }

          </p>

          {/* OVERVIEW */}

          {

          activeSection ===
          "overview"

          &&

          (

          <>

          <div className="interview-options">

            <div className="option-box">

              <label>

                Interview Type

              </label>

              <select

                value={category}

                onChange={(e) =>

                  setCategory(
                    e.target.value
                  )

                }

              >

                <option value="hr">

                  HR Interview

                </option>

                <option value="technical">

                  Technical Interview

                </option>

                <option value="mixed">

                  Mixed Interview

                </option>

              </select>

            </div>

            <div className="option-box">

              <label>

                Difficulty Level

              </label>

              <select

                value={difficulty}

                onChange={(e) =>

                  setDifficulty(
                    e.target.value
                  )

                }

              >

                <option value="easy">

                  Easy

                </option>

                <option value="medium">

                  Medium

                </option>

                <option value="hard">

                  Hard

                </option>

              </select>

            </div>

          </div>

          <button

            className="interview-btn"

            onClick={() => {

              localStorage.setItem(
                "category",
                category
              );

              localStorage.setItem(
                "difficulty",
                difficulty
              );

              navigate("/interview");

            }}

          >

            Start AI Interview

          </button>

          <div className="dashboard-cards">

            <div className="dashboard-card">

              <h2>

                {history.length}

              </h2>

              <p>
                Interviews Taken
              </p>

            </div>

            <div className="dashboard-card">

              <h2>

                {

                  history.length > 0

                  ?

                  Math.round(

                    history.reduce(
                      (acc, item) =>
                        acc + item.score,
                      0
                    ) / history.length

                  )

                  :

                  0

                }%

              </h2>

              <p>
                Average Score
              </p>

            </div>

            <div className="dashboard-card">

              <h2>

                {history.length}

              </h2>

              <p>
                AI Feedback Reports
              </p>

            </div>

          </div>

          </>

          )

          }

          {/* INTERVIEWS */}

          {

          activeSection ===
          "interviews"

          &&

          (

          <div className="history-section">

            <h2>
              Interview History
            </h2>

            {

              history.length === 0

              ?

              <p>
                No Interviews Yet
              </p>

              :

              history.map(
                (item, index) => (

                <div
                  className="history-card"
                  key={index}
                >

                  <h3>

                    Interview
                    {" "}
                    {index + 1}

                  </h3>

                  <p>

                    Date:
                    {" "}
                    {item.date}

                  </p>

                  <p>

                    Score:
                    {" "}
                    {item.score}%

                  </p>

                </div>

              ))

            }

          </div>

          )

          }

          {/* ANALYTICS */}

          {

          activeSection ===
          "analytics"

          &&

          (

          <div className="history-section">

            <h2>
              Analytics
            </h2>

            <div className="dashboard-cards">

              <div className="dashboard-card">

                <h2>

                  {

                    history.length > 0

                    ?

                    Math.max(

                      ...history.map(
                        item =>
                        item.score
                      )

                    )

                    :

                    0

                  }%

                </h2>

                <p>
                  Highest Score
                </p>

              </div>

              <div className="dashboard-card">

                <h2>

                  {

                    history.length > 0

                    ?

                    Math.min(

                      ...history.map(
                        item =>
                        item.score
                      )

                    )

                    :

                    0

                  }%

                </h2>

                <p>
                  Lowest Score
                </p>

              </div>

            </div>

          </div>

          )

          }

          {/* SETTINGS */}

          {

          activeSection ===
          "settings"

          &&

          (

          <div className="history-section">

            <h2>
              Change Password
            </h2>

            <div className="history-card">

              <input

                type="password"

                placeholder=
                "Old Password"

                value={oldPassword}

                onChange={(e)=>

                  setOldPassword(
                    e.target.value
                  )

                }

                className="password-input"

              />

              <input

                type="password"

                placeholder=
                "New Password"

                value={newPassword}

                onChange={(e)=>

                  setNewPassword(
                    e.target.value
                  )

                }

                className="password-input"

              />

              <button

                className="interview-btn"

                onClick={
                  handlePasswordChange
                }

              >

                Change Password

              </button>

              <p>

                {message}

              </p>

            </div>

          </div>

          )

          }

        </div>

      </div>

    </div>

  );

}

export default Dashboard;