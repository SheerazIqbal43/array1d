
import React, { useState, useEffect, useCallback } from 'react';
import { generateQuizQuestions } from '../services/geminiService';
import { QuizQuestion } from '../types';

const TIMER_SECONDS = 300; // 5 minutes for the quiz

const Quiz: React.FC = () => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [quizState, setQuizState] = useState<'not_started' | 'in_progress' | 'finished'>('not_started');
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [score, setScore] = useState(0);

  const fetchQuestions = useCallback(async () => {
    setLoading(true);
    setError(null);
    setQuizState('not_started');
    try {
      const fetchedQuestions = await generateQuizQuestions();
      setQuestions(fetchedQuestions);
    } catch (e) {
      setError('Failed to load quiz questions. Please try again later.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  useEffect(() => {
    if (quizState !== 'in_progress' || timeLeft === 0) return;
    const timerId = setInterval(() => {
      setTimeLeft(prevTime => prevTime - 1);
    }, 1000);
    return () => clearInterval(timerId);
  }, [quizState, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0 && quizState === 'in_progress') {
      finishQuiz();
    }
  }, [timeLeft, quizState]);

  const startQuiz = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers(new Array(questions.length).fill(null));
    setTimeLeft(TIMER_SECONDS);
    setScore(0);
    setQuizState('in_progress');
  };
  
  const finishQuiz = useCallback(() => {
    let finalScore = 0;
    questions.forEach((q, index) => {
      if (userAnswers[index] === q.correctAnswer) {
        finalScore++;
      }
    });
    setScore(finalScore);
    setQuizState('finished');
  }, [questions, userAnswers]);


  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);
  };
  
  const handleNextQuestion = () => {
      if (currentQuestionIndex < questions.length - 1) {
          setCurrentQuestionIndex(prev => prev + 1);
      } else {
          finishQuiz();
      }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (loading) return <div className="text-center p-8"><p className="text-xl text-sky-700">Loading Quiz...</p></div>;
  if (error) return <div className="text-center p-8"><p className="text-xl text-red-500">{error}</p></div>;

  if (quizState === 'not_started') {
    return (
      <div className="text-center p-8 bg-sky-100 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-sky-800 mb-4">Array Knowledge Quiz</h2>
        <p className="mb-6 text-gray-700">Test your understanding of C arrays. You'll have {TIMER_SECONDS/60} minutes to answer {questions.length} questions.</p>
        <button onClick={startQuiz} className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-xl transition-transform transform hover:scale-105">
          Start Quiz
        </button>
      </div>
    );
  }

  if (quizState === 'finished') {
    return (
      <div className="text-center p-8 bg-sky-100 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-sky-800 mb-4">Quiz Complete!</h2>
        <p className="text-5xl font-bold mb-6">Your Score: <span className="text-green-500">{score} / {questions.length}</span></p>
        <button onClick={fetchQuestions} className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-xl transition-transform transform hover:scale-105">
          Try Again with New Questions
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="p-6 bg-sky-100 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-sky-800">Question {currentQuestionIndex + 1}/{questions.length}</h2>
        <div className="text-xl font-bold text-red-500 bg-red-100 px-4 py-2 rounded-lg">{formatTime(timeLeft)}</div>
      </div>
      <p className="text-lg text-gray-800 mb-6 min-h-[50px]">{currentQuestion.question}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerSelect(option)}
            className={`p-4 rounded-lg text-left transition-all duration-200 ${userAnswers[currentQuestionIndex] === option ? 'bg-green-500 text-white ring-4 ring-green-300' : 'bg-white hover:bg-sky-200'}`}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="mt-8 text-right">
        <button
          onClick={handleNextQuestion}
          className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-6 rounded-lg transition-transform transform hover:scale-105 disabled:bg-gray-400"
          disabled={!userAnswers[currentQuestionIndex]}
        >
          {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
        </button>
      </div>
    </div>
  );
};

export default Quiz;
