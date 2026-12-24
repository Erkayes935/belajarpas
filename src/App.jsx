import { useState } from "react";
import Landing from "./components/Landing";
import Welcome from "./components/Welcome";
import Quiz from "./components/Quiz";
import Form from "./components/Form";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [page, setPage] = useState("landing");
  const [answers, setAnswers] = useState([]);
  const [userData, setUserData] = useState(null);

  function handleQuizComplete(quizAnswers) {
    setAnswers(quizAnswers);
    setPage("form");
  }

  function handleFormSubmit(data) {
    setUserData(data);
    setPage("result");
  }

  function handleRestart() {
    setAnswers([]);
    setUserData(null);
    setPage("welcome");
  }

  return (
    <main>
      {page === "landing" && <Landing onStart={() => setPage("welcome")} />}

      {page === "welcome" && <Welcome onStart={() => setPage("quiz")} />}

      {page === "quiz" && <Quiz onComplete={handleQuizComplete} />}

      {page === "form" && <Form onSubmit={handleFormSubmit} />}

      {page === "result" && (
        <Result
          answers={answers}
          userData={userData}
          onRestart={handleRestart}
        />
      )}
    </main>
  );
}

export default App;
