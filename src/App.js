import React,
{
  useState,
} from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Interview from "./pages/Interview";
import ProtectedRoute from
"./components/ProtectedRoute";
import "./css/global.css";
import Result from
"./pages/Result";

function App() {

  const [theme, setTheme] =
  useState("dark");

  const toggleTheme = () => {

    if(theme === "dark"){

      setTheme("light");

    }

    else{

      setTheme("dark");

    }

  };

  return (

    <div className={theme}>

      <BrowserRouter>

        <Routes>

          <Route
            path="/"
            element={
              <Home
                toggleTheme={toggleTheme}
              />
            }
          />

          <Route
            path="/login"
            element={
              <Login
                toggleTheme={toggleTheme}
              />
            }
          />

          <Route
            path="/signup"
            element={
              <Signup
                toggleTheme={toggleTheme}
              />
            }
          />

         <Route
  path="/dashboard"
  element={

    <ProtectedRoute>

      <Dashboard
        toggleTheme={toggleTheme}
      />

    </ProtectedRoute>

  }
/>

 <Route
  path="/interview"
  element={

    <ProtectedRoute>

      <Interview
        toggleTheme={toggleTheme}
      />

    </ProtectedRoute>

  }
/>        

<Route
  path="/result"
  element={

    <ProtectedRoute>

      <Result
        toggleTheme={toggleTheme}
      />

    </ProtectedRoute>

  }
/>

        </Routes>

      </BrowserRouter>

    </div>

  );

}

export default App;