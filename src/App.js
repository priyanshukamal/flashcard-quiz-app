import React, { useState, useEffect } from 'react';
import './styles/App.css';
import Login from './components/Login';
import Home from './components/Home';
import Quiz from './components/Quiz';
import Result from './components/Result';

function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [quizData, setQuizData] = useState({
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    userAnswers: [],
    timeLeft: 15
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check login status on app load
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true' ||
                     sessionStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
    if (loggedIn) {
      setCurrentScreen('home');
    }
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('username');
    setIsLoggedIn(false);
    setCurrentScreen('login');
    setSelectedCategory(null);
    setQuizData({
      questions: [],
      currentQuestionIndex: 0,
      score: 0,
      userAnswers: [],
      timeLeft: 15
    });
  };

  const startQuiz = (category) => {
    setSelectedCategory(category);
    setCurrentScreen('quiz');
    // Quiz initialization will be handled in Quiz component
  };

  const finishQuiz = (finalScore, totalQuestions) => {
    setQuizData(prev => ({
      ...prev,
      score: finalScore
    }));
    setCurrentScreen('result');
  };

  const restartQuiz = () => {
    setCurrentScreen('home');
    setSelectedCategory(null);
    setQuizData({
      questions: [],
      currentQuestionIndex: 0,
      score: 0,
      userAnswers: [],
      timeLeft: 15
    });
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <Login onLogin={handleLogin} />;
      case 'home':
        return (
          <Home
            selectedCategory={selectedCategory}
            onCategorySelect={setSelectedCategory}
            onStartQuiz={startQuiz}
          />
        );
      case 'quiz':
        return (
          <Quiz
            category={selectedCategory}
            quizData={quizData}
            setQuizData={setQuizData}
            onFinishQuiz={finishQuiz}
          />
        );
      case 'result':
        return (
          <Result
            score={quizData.score}
            totalQuestions={quizData.questions.length}
            onRestart={restartQuiz}
            onLogout={handleLogout}
          />
        );
      default:
        return <Login onLogin={handleLogin} />;
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header>
          <h1>FlashCard Quiz App</h1>
          <button
            className="dark-mode-toggle"
            id="darkModeToggle"
            onClick={() => {
              document.body.classList.toggle('dark-mode');
              const isDark = document.body.classList.contains('dark-mode');
              localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
              document.getElementById('darkModeToggle').textContent = isDark ? '☀' : '🌙';
            }}
          >
            🌙
          </button>
        </header>
        {renderScreen()}
      </div>
    </div>
  );
}

export default App;
