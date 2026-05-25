// Result.jsx

import React from "react";

import {
  useNavigate,
} from "react-router-dom";

import Navbar from
"../components/Navbar";

import "../css/result.css";

function Result({
  toggleTheme,
}) {

  const navigate =
  useNavigate();

  /* ANSWERS */

  const answers =

  JSON.parse(
    localStorage.getItem(
      "answers"
    )
  ) || [];

  /* SCORE */

  const score = Number(

    localStorage.getItem(
      "score"
    )

  ) || 0;

  /* CATEGORY */

  const category =

  localStorage.getItem(
    "category"
  ) || "mixed";

  /* DIFFICULTY */

  const difficulty =

  localStorage.getItem(
    "difficulty"
  ) || "easy";

  /* PERFORMANCE */

  let performance = "";

  if(score >= 80){

    performance =
    "Excellent";

  }

  else if(score >= 60){

    performance =
    "Good";

  }

  else if(score >= 40){

    performance =
    "Average";

  }

  else{

    performance =
    "Needs Improvement";

  }

  /* FEEDBACK */

  let strengths = [];

  let weaknesses = [];

  let suggestions = [];

  if(score >= 80){

    strengths = [

      "Excellent communication",

      "Strong technical knowledge",

      "Confident answers",

    ];

    weaknesses = [

      "Minor improvement needed",

    ];

    suggestions = [

      "Keep practicing advanced questions",

      "Maintain confidence level",

    ];

  }

  else if(score >= 50){

    strengths = [

      "Good basic understanding",

      "Decent communication",

    ];

    weaknesses = [

      "Some answers lacked detail",

      "Need better explanation",

    ];

    suggestions = [

      "Practice more mock interviews",

      "Improve answer structure",

    ];

  }

  else{

    strengths = [

      "Attempted all questions",

    ];

    weaknesses = [

      "Weak technical concepts",

      "Short answers",

      "Low confidence",

    ];

    suggestions = [

      "Practice basic concepts",

      "Improve communication skills",

      "Give more detailed answers",

    ];

  }

  return (

    <div className="result-page">

      <Navbar
        toggleTheme={toggleTheme}
      />

      <div className="result-container">

        <h1>
          Interview Result
        </h1>

        {/* SCORE */}

        <div className="score-box">

          <h2>
            Your Score
          </h2>

          <h1>
            {score}%
          </h1>

        </div>

        {/* RESULT DETAILS */}

        <div className="result-details">

          <div className="detail-card">

            <h3>
              Category
            </h3>

            <p>
              {category}
            </p>

          </div>

          <div className="detail-card">

            <h3>
              Difficulty
            </h3>

            <p>
              {difficulty}
            </p>

          </div>

          <div className="detail-card">

            <h3>
              Total Questions
            </h3>

            <p>
              {answers.length}
            </p>

          </div>

          <div className="detail-card">

            <h3>
              Performance
            </h3>

            <p>
              {performance}
            </p>

          </div>

        </div>

        {/* FEEDBACK */}

        <div className="feedback-section">

          {/* STRENGTHS */}

          <div className="feedback-card">

            <h2>
              Strengths
            </h2>

            <ul>

              {

                strengths.map(
                  (item, index) => (

                  <li key={index}>

                    {item}

                  </li>

                ))

              }

            </ul>

          </div>

          {/* WEAKNESSES */}

          <div className="feedback-card">

            <h2>
              Weaknesses
            </h2>

            <ul>

              {

                weaknesses.map(
                  (item, index) => (

                  <li key={index}>

                    {item}

                  </li>

                ))

              }

            </ul>

          </div>

          {/* SUGGESTIONS */}

          <div className="feedback-card">

            <h2>
              AI Suggestions
            </h2>

            <ul>

              {

                suggestions.map(
                  (item, index) => (

                  <li key={index}>

                    {item}

                  </li>

                ))

              }

            </ul>

          </div>

        </div>

        {/* ANSWERS */}

        <div className="answers-section">

          {

            answers.map(
              (item, index) => {

              /* KEYWORD % */

              const keywordPercent =

              Math.round(

                (
                  item.keywordMatch /
                  item.totalKeywords
                ) * 100

              );

              /* CONFIDENCE */

              let confidence = "";

              if(item.answerLength > 150){

                confidence =
                "High";

              }

              else if(
                item.answerLength > 70
              ){

                confidence =
                "Medium";

              }

              else{

                confidence =
                "Low";

              }

              /* AI REVIEW */

              let review = "";

              if(keywordPercent >= 75){

                review =
                "Excellent answer with strong technical explanation.";

              }

              else if(
                keywordPercent >= 50
              ){

                review =
                "Good answer but can be improved with more details.";

              }

              else{

                review =
                "Weak answer. Add more relevant concepts and explanation.";

              }

              return (

              <div
                className="answer-card"
                key={index}
              >

                <h2>

                  Q{index + 1}.
                  {" "}
                  {item.question}

                </h2>

                <p>

                  {item.answer}

                </p>

                <h3>

                  Score:
                  {" "}
                  {item.score}

                </h3>

                <h3>

                  Keyword Match:
                  {" "}
                  {keywordPercent}%

                </h3>

                <h3>

                  Confidence:
                  {" "}
                  {confidence}

                </h3>

                <h3>

                  AI Review:
                </h3>

                <p>

                  {review}

                </p>

              </div>

            )})

          }

        </div>

        {/* BUTTONS */}

        <div className="result-buttons">

          <button

            className="restart-btn"

            onClick={() =>

              navigate("/dashboard")

            }

          >

            Restart Interview

          </button>

          <button

            className="dashboard-btn"

            onClick={() =>

              navigate("/dashboard")

            }

          >

            Go To Dashboard

          </button>

        </div>

      </div>

    </div>

  );

}

export default Result;