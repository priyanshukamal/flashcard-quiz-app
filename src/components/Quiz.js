import React, { useState, useEffect } from 'react';
import '../styles/Quiz.css';

const questionCategories = {
  currentAffairs: {
    name: "Current Affairs",
    icon: "📰",
    questions: [
      {
        question: "Who won the ICC Men's T20 World Cup 2024?",
        options: ["India", "England", "Australia", "South Africa"],
        answer: "India"
      },
      {
        question: "Which country hosted the G20 Summit in 2024?",
        options: ["Brazil", "India", "Italy", "Japan"],
        answer: "Brazil"
      },
      {
        question: "Who was elected as the President of Indonesia in 2024?",
        options: ["Joko Widodo", "Prabowo Subianto", "Anies Baswedan", "Ganjar Pranowo"],
        answer: "Prabowo Subianto"
      },
      {
        question: "Which company launched the first commercial quantum computer in 2024?",
        options: ["IBM", "Google", "Microsoft", "Intel"],
        answer: "IBM"
      },
      {
        question: "Which country won the most medals in the 2024 Paris Olympics?",
        options: ["United States", "China", "Great Britain", "Japan"],
        answer: "United States"
      }
    ]
  },
  science: {
    name: "Science & Technology",
    icon: "🔬",
    questions: [
      {
        question: "Which tech giant launched its own AI chatbot 'Gemini Ultra' in 2024?",
        options: ["Google", "Microsoft", "Meta", "Apple"],
        answer: "Google"
      },
      {
        question: "Which country's spacecraft successfully landed on the far side of the Moon in 2024?",
        options: ["USA", "China", "India", "Russia"],
        answer: "China"
      },
      {
        question: "Which country approved the world's first malaria vaccine in 2024?",
        options: ["United States", "United Kingdom", "South Africa", "Australia"],
        answer: "United Kingdom"
      },
      {
        question: "Which country launched the 'Artemis' mission to establish a lunar base in 2024?",
        options: ["USA", "China", "Russia", "European Union"],
        answer: "USA"
      },
      {
        question: "What is the name of NASA's mission to study Jupiter's moon Europa?",
        options: ["Europa Clipper", "Juno", "Voyager 3", "Galileo 2"],
        answer: "Europa Clipper"
      }
    ]
  },
  politics: {
    name: "Politics",
    icon: "🏛",
    questions: [
      {
        question: "Who won the Nobel Peace Prize in 2024?",
        options: ["Greta Thunberg", "Volodymyr Zelenskyy", "Climate activists", "World Health Organization"],
        answer: "Climate activists"
      },
      {
        question: "Which Indian state launched the Universal Basic Income scheme in 2024?",
        options: ["Kerala", "Tamil Nadu", "Delhi", "Karnataka"],
        answer: "Delhi"
      },
      {
        question: "What was the theme of India's Republic Day parade in 2025?",
        options: ["Women Empowerment", "Digital India", "Viksit Bharat", "Green Energy"],
        answer: "Viksit Bharat"
      },
      {
        question: "Which country became the most populous in the world in 2024?",
        options: ["China", "India", "United States", "Indonesia"],
        answer: "India"
      },
      {
        question: "Who was named Time Magazine's Person of the Year for 2024?",
        options: ["Taylor Swift", "Sam Altman", "Volodymyr Zelenskyy", "Climate Scientists"],
        answer: "Sam Altman"
      }
    ]
  },
  sports: {
    name: "Sports",
    icon: "⚽",
    questions: [
      {
        question: "Which country won the FIFA World Cup 2026?",
        options: ["Brazil", "France", "Argentina", "Germany"],
        answer: "Argentina"
      },
      {
        question: "Who won the Ballon d'Or in 2024?",
        options: ["Kylian Mbappé", "Erling Haaland", "Lionel Messi", "Jude Bellingham"],
        answer: "Kylian Mbappé"
      },
      {
        question: "Which country hosted the 2024 Summer Olympics?",
        options: ["Paris", "Los Angeles", "Tokyo", "London"],
        answer: "Paris"
      },
      {
        question: "Who won the Wimbledon Men's Singles title in 2024?",
        options: ["Novak Djokovic", "Carlos Alcaraz", "Jannik Sinner", "Daniil Medvedev"],
        answer: "Carlos Alcaraz"
      },
      {
        question: "Which team won the NBA Championship in 2024?",
        options: ["Golden State Warriors", "Los Angeles Lakers", "Boston Celtics", "Denver Nuggets"],
        answer: "Boston Celtics"
      }
    ]
  },
  entertainment: {
    name: "Entertainment",
    icon: "🎬",
    questions: [
      {
        question: "Which film won the Academy Award for Best Picture in 2024?",
        options: ["Oppenheimer", "Barbie", "Killers of the Flower Moon", "The Holdovers"],
        answer: "Oppenheimer"
      },
      {
        question: "Who won the Booker Prize in 2024?",
        options: ["Salman Rushdie", "Margaret Atwood", "Paul Lynch", "Arundhati Roy"],
        answer: "Paul Lynch"
      },
      {
        question: "Which Indian city hosted the International Film Festival of India in 2024?",
        options: ["Mumbai", "Goa", "Kolkata", "Chennai"],
        answer: "Goa"
      },
      {
        question: "Who won the Grammy Award for Album of the Year in 2024?",
        options: ["Taylor Swift", "Beyoncé", "Adele", "Harry Styles"],
        answer: "Taylor Swift"
      },
      {
        question: "Which streaming service released the most-watched series of 2024?",
        options: ["Netflix", "Amazon Prime", "Disney+", "HBO Max"],
        answer: "Netflix"
      }
    ]
  },
  business: {
    name: "Business & Economy",
    icon: "💼",
    questions: [
      {
        question: "Who became the CEO of Microsoft in 2024?",
        options: ["Satya Nadella", "Amy Hood", "Brad Smith", "No change"],
        answer: "Satya Nadella"
      },
      {
        question: "Which Indian bank introduced India's first 'Green Fixed Deposit' in 2024?",
        options: ["SBI", "HDFC", "ICICI", "Axis"],
        answer: "SBI"
      },
      {
        question: "Which country hosted the COP29 climate conference in 2024?",
        options: ["Brazil", "Azerbaijan", "UAE", "Germany"],
        answer: "Azerbaijan"
      },
      {
        question: "Which company acquired Twitter in 2024?",
        options: ["Elon Musk", "Google", "Meta", "It remained independent"],
        answer: "Elon Musk"
      },
      {
        question: "What was India's GDP growth rate in 2024?",
        options: ["6.5%", "7.2%", "5.8%", "8.1%"],
        answer: "7.2%"
      }
    ]
  }
};

const Quiz = ({ category, quizData, setQuizData, onFinishQuiz }) => {
  const [timerInterval, setTimerInterval] = useState(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    // Initialize quiz data when component mounts
    const categoryData = questionCategories[category];
    setQuizData({
      questions: [...categoryData.questions],
      currentQuestionIndex: 0,
      score: 0,
      userAnswers: new Array(categoryData.questions.length).fill(null),
      timeLeft: 15
    });
  }, [category, setQuizData]);

  useEffect(() => {
    if (quizData.questions.length > 0) {
      startTimer();
      return () => clearInterval(timerInterval);
    }
  }, [quizData.currentQuestionIndex, quizData.questions.length]);

  const startTimer = () => {
    if (timerInterval) clearInterval(timerInterval);
    const interval = setInterval(() => {
      setQuizData(prev => {
        if (prev.timeLeft <= 1) {
          clearInterval(interval);
          // Auto-select first option if time runs out
          if (prev.userAnswers[prev.currentQuestionIndex] === null) {
            const firstOption = prev.questions[prev.currentQuestionIndex].options[0];
            selectOption(firstOption);
          }
          return prev;
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);
    setTimerInterval(interval);
  };

  const selectOption = (selectedOption) => {
    const question = quizData.questions[quizData.currentQuestionIndex];
    setQuizData(prev => {
      const newUserAnswers = [...prev.userAnswers];
      newUserAnswers[prev.currentQuestionIndex] = selectedOption;

      let newScore = prev.score;
      if (selectedOption === question.answer) {
        newScore++;
      }

      return {
        ...prev,
        userAnswers: newUserAnswers,
        score: newScore
      };
    });
    clearInterval(timerInterval);
  };

  const showPreviousQuestion = () => {
    if (quizData.currentQuestionIndex > 0) {
      setQuizData(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex - 1
      }));
      setFlipped(false);
    }
  };

  const showNextQuestion = () => {
    if (quizData.currentQuestionIndex < quizData.questions.length - 1) {
      setQuizData(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1
      }));
      setFlipped(false);
    } else {
      finishQuiz();
    }
  };

  const shuffleQuestions = () => {
    setQuizData(prev => {
      const shuffled = [...prev.questions];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return {
        ...prev,
        questions: shuffled,
        currentQuestionIndex: 0,
        userAnswers: new Array(shuffled.length).fill(null),
        score: 0
      };
    });
    setFlipped(false);
  };

  const finishQuiz = () => {
    clearInterval(timerInterval);
    onFinishQuiz(quizData.score, quizData.questions.length);
  };

  const flipCard = () => {
    if (quizData.userAnswers[quizData.currentQuestionIndex] !== null) {
      setFlipped(!flipped);
    }
  };

  if (quizData.questions.length === 0) {
    return <div>Loading...</div>;
  }

  const currentQuestion = quizData.questions[quizData.currentQuestionIndex];
  const userAnswer = quizData.userAnswers[quizData.currentQuestionIndex];

  return (
    <div className="screen quiz-screen active" id="quizScreen">
      <div className="quiz-header">
        <div className="progress-text" id="progressText">
          Question {quizData.currentQuestionIndex + 1} of {quizData.questions.length}
        </div>
        <div className="timer" id="timer">{quizData.timeLeft}s</div>
      </div>
      <div className="progress-bar">
        <div
          className="progress"
          id="progress"
          style={{ width: `${((quizData.currentQuestionIndex + 1) / quizData.questions.length) * 100}%` }}
        ></div>
      </div>

      <div className="flashcard-container">
        <div className={`flashcard ${flipped ? 'flipped' : ''}`} id="flashcard" onClick={flipCard}>
          <div className="flashcard-front">
            <div className="question-text" id="questionText">{currentQuestion.question}</div>
            <div className="options-container" id="optionsContainer">
              {currentQuestion.options.map((option, index) => (
                <div
                  key={index}
                  className={`option ${
                    userAnswer === option ? 'selected' : ''
                  } ${
                    userAnswer && option === currentQuestion.answer ? 'correct' : ''
                  } ${
                    userAnswer && userAnswer !== currentQuestion.answer && option === userAnswer ? 'wrong' : ''
                  }`}
                  onClick={() => userAnswer === null && selectOption(option)}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>
          <div className="flashcard-back">
            <div className="answer-text" id="answerText">{currentQuestion.answer}</div>
            <div className="feedback" id="feedback">
              {userAnswer === currentQuestion.answer ? "Correct! 🎉" : "Incorrect! 😞"}
            </div>
          </div>
        </div>
      </div>

      <div className="quiz-controls">
        <button className="btn" id="prevBtn" onClick={showPreviousQuestion} disabled={quizData.currentQuestionIndex === 0}>
          Previous
        </button>
        <button className="btn" id="shuffleBtn" onClick={shuffleQuestions}>
          Shuffle Questions
        </button>
        <button
          className="btn"
          id="nextBtn"
          onClick={showNextQuestion}
        >
          {quizData.currentQuestionIndex === quizData.questions.length - 1 ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default Quiz;
