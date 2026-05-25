import React,
{
  useState,
} from "react";

import Navbar from
"../components/Navbar";

import "../css/login.css";

import API from
"../utils/api";

function Signup({
  toggleTheme,
}) {

  const [name, setName] =
  useState("");

  const [email, setEmail] =
  useState("");

  const [password, setPassword] =
  useState("");

  const handleSignup =
  async (e) => {

    e.preventDefault();

    try{

      const res =
      await API.post(
        "/users/register",
        {
          name,
          email,
          password,
        }
      );

      alert(res.data.message);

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
            Create Account
          </h1>

          <p>
            Start your AI interview
            preparation today.
          </p>

          <form
            onSubmit={handleSignup}
          >

            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e)=>
                setName(e.target.value)
              }
            />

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

              Signup

            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default Signup;