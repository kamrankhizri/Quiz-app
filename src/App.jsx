import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Loader from "./components/Loader";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";
import Review from "./pages/Review";
import { generateQuizzes } from "./utils/questions";
import './App.css'

export default function App() {
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [lastResult, setLastResult] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setQuestions(generateQuizzes(10)); // yahan number change karo agar chhote quiz chahiye
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <Loader />;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.5 }}
      >
        <Routes>
          <Route path="/" element={<Home total={questions.length} />} />
          <Route
            path="/quiz"
            element={<Quiz questions={questions} setLastResult={setLastResult} />}
          />
          <Route path="/result" element={<Result lastResult={lastResult} />} />
          <Route path="/review" element={<Review lastResult={lastResult} />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}
