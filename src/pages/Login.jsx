import React,
{
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import Navbar from
"../components/Navbar";

import "../css/login.css";

import API from
"../utils/api";

function Login({
  toggleTheme,
}) {

  const [email, setEmail] =
  useState("");

  const [password, setPassword] =
  useState("");

  const navigate =
  useNavigate();

  const handleLogin =
  async (e) => {

    e.preventDefault();

    try{

      const res =
      await API.post(
        "/users/login",
        {
          email,
          password,
        }
      );

      /* TOKEN */

      localStorage.setItem(
        "token",
        res.data.token
      );

      /* USER EMAIL */

      localStorage.setItem(
        "userEmail",
        email
      );

      alert("Login Success");

      navigate("/dashboard");

    }

    catch(error){

      alert(
        error.response.data.message
      );

    }

  };

  return (

    <div className="login-page">

      <Navbar
        toggleTheme={toggleTheme}
      />

      <div className="login-container">

        <div className="login-box">

          <h1>
            Welcome Back
          </h1>

          <p>
            Login to continue your
            AI interview journey.
          </p>

          <form
            onSubmit={handleLogin}
          >

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e)=>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e)=>
                setPassword(e.target.value)
              }
            />

            <button type="submit">

              Login

            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default Login;