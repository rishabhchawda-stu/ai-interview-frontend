// Interview.jsx

import React,
{
  useEffect,
  useState,
} from "react";

import Webcam from
"react-webcam";

import Navbar from
"../components/Navbar";

import "../css/interview.css";

function Interview({
  toggleTheme,
}) {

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

  /* TECH QUESTIONS */

  const technicalQuestions = {

    easy:[

      {
        question:
        "What is HTML?",

        keywords:[
          "markup",
          "web",
          "structure",
          "tag",
        ],
      },

      {
        question:
        "What is CSS?",

        keywords:[
          "style",
          "design",
          "layout",
          "color",
        ],
      },

      {
        question:
        "What is React?",

        keywords:[
          "library",
          "ui",
          "component",
          "virtual dom",
        ],
      },

      {
        question:
        "Difference between var let const?",

        keywords:[
          "scope",
          "variable",
          "block",
          "javascript",
        ],
      },

      {
        question:
        "What is JavaScript?",

        keywords:[
          "language",
          "web",
          "browser",
          "script",
        ],
      },

    ],

    medium:[

      {
        question:
        "Explain React Hooks.",

        keywords:[
          "state",
          "effect",
          "hook",
          "functional",
        ],
      },

      {
        question:
        "Difference between SQL and MongoDB?",

        keywords:[
          "database",
          "nosql",
          "table",
          "document",
        ],
      },

      {
        question:
        "What is JWT Authentication?",

        keywords:[
          "token",
          "authentication",
          "security",
          "login",
        ],
      },

      {
        question:
        "Explain API.",

        keywords:[
          "request",
          "response",
          "server",
          "endpoint",
        ],
      },

      {
        question:
        "What is Node.js?",

        keywords:[
          "javascript",
          "server",
          "runtime",
          "backend",
        ],
      },

    ],

    hard:[

      {
        question:
        "Explain Event Loop in JavaScript.",

        keywords:[
          "async",
          "callback",
          "queue",
          "thread",
        ],
      },

      {
        question:
        "What is Virtual DOM?",

        keywords:[
          "react",
          "dom",
          "performance",
          "update",
        ],
      },

      {
        question:
        "Difference between authentication and authorization?",

        keywords:[
          "security",
          "login",
          "permission",
          "access",
        ],
      },

      {
        question:
        "Explain React rendering.",

        keywords:[
          "component",
          "render",
          "state",
          "virtual dom",
        ],
      },

      {
        question:
        "How does async await work?",

        keywords:[
          "promise",
          "asynchronous",
          "javascript",
          "await",
        ],
      },

    ],

  };

  /* HR QUESTIONS */

  const hrQuestions = {

    easy:[

      {
        question:
        "Tell me about yourself.",

        keywords:[
          "student",
          "skills",
          "education",
          "background",
        ],
      },

      {
        question:
        "Why should we hire you?",

        keywords:[
          "skills",
          "hardworking",
          "team",
          "knowledge",
        ],
      },

      {
        question:
        "What are your strengths?",

        keywords:[
          "confidence",
          "communication",
          "leadership",
          "teamwork",
        ],
      },

      {
        question:
        "Why do you want this job?",

        keywords:[
          "career",
          "growth",
          "company",
          "opportunity",
        ],
      },

      {
        question:
        "Introduce yourself briefly.",

        keywords:[
          "name",
          "education",
          "skills",
          "goal",
        ],
      },

    ],

    medium:[

      {
        question:
        "Where do you see yourself in 5 years?",

        keywords:[
          "growth",
          "career",
          "leadership",
          "success",
        ],
      },

      {
        question:
        "Describe a challenge you faced.",

        keywords:[
          "problem",
          "solution",
          "challenge",
          "experience",
        ],
      },

      {
        question:
        "How do you handle pressure?",

        keywords:[
          "calm",
          "manage",
          "focus",
          "work",
        ],
      },

      {
        question:
        "Tell me about teamwork.",

        keywords:[
          "team",
          "collaboration",
          "communication",
          "support",
        ],
      },

      {
        question:
        "Describe your leadership skills.",

        keywords:[
          "leader",
          "manage",
          "motivate",
          "team",
        ],
      },

    ],

    hard:[

      {
        question:
        "Describe a professional failure.",

        keywords:[
          "failure",
          "learning",
          "improvement",
          "experience",
        ],
      },

      {
        question:
        "How would you manage conflict in team?",

        keywords:[
          "communication",
          "team",
          "solution",
          "conflict",
        ],
      },

      {
        question:
        "Explain a difficult workplace situation.",

        keywords:[
          "challenge",
          "problem",
          "solution",
          "work",
        ],
      },

      {
        question:
        "How do you handle criticism?",

        keywords:[
          "feedback",
          "improvement",
          "learning",
          "positive",
        ],
      },

      {
        question:
        "Tell me about a risky decision.",

        keywords:[
          "risk",
          "decision",
          "result",
          "learning",
        ],
      },

    ],

  };

  /* FINAL QUESTIONS */

  let finalQuestions = [];

  if(category === "hr"){

    finalQuestions =
    hrQuestions[difficulty];

  }

  else if(
    category === "technical"
  ){

    finalQuestions =
    technicalQuestions[
      difficulty
    ];

  }

  else{

    finalQuestions = [

      ...technicalQuestions[
        difficulty
      ],

      ...hrQuestions[
        difficulty
      ],

    ];

  }

  /* RANDOM QUESTIONS */

  const [questions] =
  useState(() => {

    return [...finalQuestions]
    .sort(
      () => Math.random() - 0.5
    );

  });

  /* STATES */

  const [currentQuestion,
  setCurrentQuestion] =
  useState(0);

  const [time, setTime] =
  useState(45);

  const [answer, setAnswer] =
  useState("");

  const [answers, setAnswers] =
  useState([]);

  const [score, setScore] =
  useState(0);

  const [listening,
  setListening] =
  useState(false);

  /* NEXT QUESTION */

  const nextQuestion = () => {

    const keywords =

    questions[
      currentQuestion
    ].keywords;

    let matched = 0;

    keywords.forEach((word) => {

      if(

        answer
        .toLowerCase()
        .includes(word)

      ){

        matched++;

      }

    });

    const questionScore =
    matched * 5;

    /* SAVE ANSWERS */

    const updatedAnswers = [

      ...answers,

      {

        question:
        questions[
          currentQuestion
        ].question,

        answer:answer,

        score:
        questionScore,

        keywordMatch:
        matched,

        totalKeywords:
        keywords.length,

        answerLength:
        answer.length,

      },

    ];

    setAnswers(updatedAnswers);

    let updatedScore =
    score + questionScore;

    setScore(updatedScore);

    setAnswer("");

    /* NEXT QUESTION */

    if(

      currentQuestion <
      questions.length - 1

    ){

      setCurrentQuestion(

        currentQuestion + 1

      );

      setTime(45);

    }

    else{

      localStorage.setItem(

        "answers",

        JSON.stringify(
          updatedAnswers
        )

      );

      localStorage.setItem(
        "score",
        updatedScore
      );

      /* USER HISTORY */

      const userEmail =

      localStorage.getItem(
        "userEmail"
      );

      const historyKey =

      `history_${userEmail}`;

      const oldHistory =

      JSON.parse(

        localStorage.getItem(
          historyKey
        )

      ) || [];

      const newInterview = {

        date:

        new Date()
        .toLocaleDateString(),

        score:updatedScore,

      };

      localStorage.setItem(

        historyKey,

        JSON.stringify([

          ...oldHistory,

          newInterview,

        ])

      );

      window.location.href =
      "/result";

    }

  };

  /* TIMER */

  useEffect(() => {

    const timer = setInterval(() => {

      setTime((prev) => {

        if(prev <= 1){

          clearInterval(timer);

          setTimeout(() => {

            nextQuestion();

          }, 500);

          return 0;

        }

        return prev - 1;

      });

    }, 1000);

    return () => clearInterval(timer);

  }, [currentQuestion]);

  /* SPEECH RECOGNITION */

  const startListening = () => {

    const SpeechRecognition =

    window.SpeechRecognition ||

    window.webkitSpeechRecognition;

    const recognition =
    new SpeechRecognition();

    recognition.continuous =
    true;

    recognition.interimResults =
    true;

    recognition.lang = "en-US";

    recognition.start();

    setListening(true);

    recognition.onresult =
    (event) => {

      let transcript = "";

      for(
        let i = 0;
        i < event.results.length;
        i++
      ){

        transcript +=
        event.results[i][0]
        .transcript;

      }

      setAnswer(transcript);

    };

    recognition.onend = () => {

      setListening(false);

    };

  };

  return (

    <div className="interview-page">

      <Navbar
        toggleTheme={toggleTheme}
      />

      <div className="interview-container">

        {/* LEFT SECTION */}

        <div className="question-section">

          <div className="question-top">

            <h2>

              Question
              {" "}
              {currentQuestion + 1}
              /
              {questions.length}

            </h2>

            <div className="timer">

              00:
              {
                time < 10
                ?
                `0${time}`
                :
                time
              }

            </div>

          </div>

          {/* PROGRESS BAR */}

          <div className="progress-container">

            <div
              className="progress-bar"

              style={{

                width:

                `${

                  (
                    (currentQuestion + 1)
                    /
                    questions.length
                  ) * 100

                }%`

              }}

            >

            </div>

          </div>

          <div className="question-box">

            <h1>

              {
                questions[
                  currentQuestion
                ].question
              }

            </h1>

          </div>

          <textarea

            placeholder=
            "Write your answer here..."

            value={answer}

            onChange={(e)=>

              setAnswer(
                e.target.value
              )

            }

          />

          <button

            className="mic-btn"

            onClick={startListening}

          >

            {

              listening
              ?

              "Listening..."

              :

              "🎤 Start Speaking"

            }

          </button>

          <button

            className="submit-btn"

            onClick={nextQuestion}

          >

            Next Question

          </button>

        </div>

        {/* RIGHT SECTION */}

        <div className="video-section">

          <div className="camera-box">

            <Webcam

              audio={true}

              mirrored={true}

              className="webcam"

            />

          </div>

          <div className="mic-status">

            🎤 Microphone Active

          </div>

        </div>

      </div>

    </div>

  );

}

export default Interview;