"use client";

import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { FaFlask, FaGlobeAfrica, FaCheck, FaTimes, FaRedo, FaBrain } from "react-icons/fa";

// Helper function to shuffle an array
function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// --- HOME COMPONENT ---
function Home({ onStart }) {
  const [configs, setConfigs] = useState({
    "Science & Nature": { amount: 5, difficulty: "easy" },
    "Geography": { amount: 5, difficulty: "easy" },
  });

  const handleConfigChange = (categoryName, key, value) => {
    setConfigs((prev) => ({
      ...prev,
      [categoryName]: { ...prev[categoryName], [key]: value },
    }));
  };

  const categories = [
    { name: "Science & Nature", icon: <FaFlask size={28} className="text-cyan-500" /> },
    { name: "Geography", icon: <FaGlobeAfrica size={28} className="text-amber-500" /> },
  ];

  return (
    <div className="min-h-screen w-full bg-slate-100 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-10">
        <FaBrain size={48} className="text-indigo-500 mx-auto mb-4" />
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-800 mb-2 tracking-tighter">
          Trivia Challenge
        </h1>
        <p className="text-lg text-slate-500">
          Sharpen your mind.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {categories.map((cat, index) => {
          const config = configs[cat.name];
          return (
            <div key={cat.name} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-200 flex flex-col animate-slide-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-3 bg-slate-100 rounded-lg">{cat.icon}</div>
                <h2 className="text-2xl font-bold text-slate-800">{cat.name}</h2>
              </div>
              <div className="space-y-5 mb-8 flex-grow">
                <div className="flex items-center justify-between">
                  <label className="font-medium text-slate-600">Questions:</label>
                  <div className="relative">
                    <select value={config.amount} onChange={(e) => handleConfigChange(cat.name, "amount", Number(e.target.value))} className="appearance-none w-28 text-center py-2 px-4 bg-sky-50 border border-sky-200 text-sky-800 font-medium rounded-lg focus:border-sky-500 focus:ring-sky-500 outline-none">
                      <option value={5}>5</option>
                      <option value={10}>10</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-sky-700">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <label className="font-medium text-slate-600">Difficulty:</label>
                   <div className="relative">
                    <select value={config.difficulty} onChange={(e) => handleConfigChange(cat.name, "difficulty", e.target.value)} className="appearance-none w-32 text-center py-2 px-4 bg-sky-50 border border-sky-200 text-sky-800 font-medium rounded-lg focus:border-sky-500 focus:ring-sky-500 outline-none">
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                     <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-sky-700">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                </div>
              </div>
              <button onClick={() => onStart({ categoryName: cat.name, ...config })} className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-sm hover:bg-indigo-700 transition-all active:scale-95">
                Start Quiz
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}


// --- QUIZ COMPONENTS ---
function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2 text-sm">
        <span className="font-semibold text-slate-600">Question {current} of {total}</span>
        <span className="font-bold text-indigo-600">{pct}%</span>
      </div>
      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
        <div className="h-2 rounded-full transition-all duration-300 bg-indigo-600" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function QuestionCard({ questionObj, onSelect, selectedIndex }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-8 w-full border border-slate-200 animate-slide-fade-in">
      <h3 className="text-2xl font-bold text-slate-800 mb-6">{questionObj.question}</h3>
      <div className="grid grid-cols-1 gap-4">
        {questionObj.options.map((opt, idx) => {
          const isSelected = selectedIndex === idx;
          const baseClasses = "text-left p-4 rounded-lg border-2 transition-all w-full flex items-center space-x-4";
          const stateClasses = isSelected
            ? "border-indigo-500 bg-indigo-50 shadow-md"
            : "border-slate-300 bg-white hover:border-indigo-400 hover:bg-indigo-50";
          
          return (
            <button key={idx} onClick={() => onSelect(idx)} className={`${baseClasses} ${stateClasses}`}>
              <div className={`flex items-center justify-center w-8 h-8 rounded-md font-bold text-sm flex-shrink-0 ${isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                {String.fromCharCode(65 + idx)}
              </div>
              <span className="flex-1 font-medium text-slate-700">{opt}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function QuizView({ questions, onFinish }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleNext = () => {
    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      onFinish(answers);
    }
  };

  const handleSelect = (selectedIndex) => {
    const newAnswers = [...answers];
    newAnswers[currentQ] = {
      questionId: questions[currentQ].id,
      selectedIndex,
    };
    setAnswers(newAnswers);
  };

  const selectedIndex = answers[currentQ]?.selectedIndex;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 p-4">
      <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto">
        <div className="mb-6 w-full">
          <ProgressBar current={currentQ + 1} total={questions.length} />
        </div>
        <QuestionCard questionObj={questions[currentQ]} selectedIndex={selectedIndex} onSelect={handleSelect} />
        <div className="flex justify-end mt-6 w-full">
          <button onClick={handleNext} disabled={selectedIndex === undefined} className="px-10 py-3 w-48 rounded-lg font-semibold transition-all disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 active:scale-95">
            {currentQ + 1 === questions.length ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}


// --- RESULTS COMPONENT ---
function Results({ questions, answers, onRestart, quizSettings }) {
  const score = questions.reduce((acc, question, index) => {
    const userAnswer = answers[index];
    const correctIndex = question.options.indexOf(question.correctAnswer);
    return userAnswer?.selectedIndex === correctIndex ? acc + 1 : acc;
  }, 0);
  
  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="min-h-screen w-full bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-slate-200 mb-8 animate-slide-fade-in">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Quiz Complete!</h1>
          <p className="text-slate-500 mb-6">You finished the {quizSettings?.categoryName} quiz.</p>
          <div className="text-6xl font-extrabold text-indigo-600">{percentage}%</div>
          <div className="text-2xl font-semibold text-slate-700 mt-1">
            {score} / {questions.length} Correct
          </div>
          <button onClick={onRestart} className="mt-8 px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-sm hover:bg-indigo-700 transition-all flex items-center justify-center mx-auto space-x-2 active:scale-95">
            <FaRedo />
            <span>Take Another Quiz</span>
          </button>
        </div>

        <div className="space-y-4">
          {questions.map((question, index) => {
            const userAnswer = answers[index];
            const correctIndex = question.options.indexOf(question.correctAnswer);
            const userSelectedIndex = userAnswer?.selectedIndex;
            const isCorrect = userSelectedIndex === correctIndex;
            
            return (
              <div key={question.id} className="bg-white p-5 rounded-lg shadow-sm border border-slate-200 animate-slide-fade-in" style={{ animationDelay: `${100 + index * 100}ms` }}>
                <p className="font-semibold text-slate-800 mb-3">{index + 1}. {question.question}</p>
                <div className="space-y-2">
                  {question.options.map((option, optIndex) => {
                    let optionClass = "bg-slate-100 border-transparent text-slate-700";
                    let icon = null;

                    if (optIndex === correctIndex) {
                      optionClass = "bg-emerald-50 border-emerald-300 text-emerald-800 font-medium";
                      icon = <FaCheck className="text-emerald-500 ml-auto" />;
                    }
                    if (optIndex === userSelectedIndex && !isCorrect) {
                      optionClass = "bg-red-50 border-red-300 text-red-800 font-medium";
                      icon = <FaTimes className="text-red-500 ml-auto" />;
                    }

                    return (
                      <div key={optIndex} className={`p-3 rounded-md border flex items-center text-sm ${optionClass}`}>
                        <span>{option}</span>
                        {icon}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


// --- MAIN APP COMPONENT ---
export default function App() {
  const [questions, setQuestions] = useState(null);
  const [quizSettings, setQuizSettings] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [finalAnswers, setFinalAnswers] = useState(null);
  const navigate = useNavigate();

  async function startQuiz(settings) {
    setLoading(true);
    setError(null);
    setFinalAnswers(null);
    setQuestions(null);
    setQuizSettings(settings);

    try {
      const res = await fetch('/questions.json');
      if (!res.ok) throw new Error("Could not load questions.");
      const data = await res.json();
      
      const filtered = data.questions.filter(q => 
        q.category === settings.categoryName && q.difficulty === settings.difficulty
      );

      if (filtered.length < settings.amount) {
        throw new Error(`Not enough questions for this selection. Found ${filtered.length}, but you need ${settings.amount}. Please try a different category or difficulty.`);
      }
      
      const selectedQs = shuffleArray(filtered).slice(0, settings.amount);
      const normalized = selectedQs.map(q => ({
          ...q,
          options: shuffleArray(q.options),
      }));

      setQuestions(normalized);
      navigate("/quiz");
    } catch (err) {
      setError(err.message || String(err));
      navigate("/quiz");
    } finally {
      setLoading(false);
    }
  }

  function handleFinish(answers) {
    setFinalAnswers(answers);
    navigate("/results");
  }

  function handleRestart() {
    setFinalAnswers(null);
    setQuestions(null);
    setQuizSettings(null);
    navigate("/");
  }

  const renderContent = () => {
    if (loading) return <div className="text-xl font-semibold">Loading...</div>;
    if (error) return (
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center border border-slate-200">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Oops! An Error Occurred</h2>
        <p className="text-slate-600 mb-6">{error}</p>
        <button onClick={handleRestart} className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg">Back to Home</button>
      </div>
    );
    if (questions) return <QuizView questions={questions} onFinish={handleFinish} />;
    return null;
  };

  return (
    <Routes>
      <Route path="/" element={<Home onStart={startQuiz} />} />
      <Route path="/quiz" element={<div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">{renderContent()}</div>} />
      <Route path="/results" element={ finalAnswers && questions ? 
          <Results questions={questions} answers={finalAnswers} onRestart={handleRestart} quizSettings={quizSettings} /> : null } />
    </Routes>
  );
}

