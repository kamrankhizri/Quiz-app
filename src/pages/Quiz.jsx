import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import shuffle from "../utils/helper.js";
import ProgressBar from "../components/ProgressBar.jsx";
import confetti from "canvas-confetti";

export default function Quiz({ questions, setLastResult }) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [timeLeft, setTimeLeft] = useState(20); // ⏱ 20 sec timer
  const navigate = useNavigate();

  // ✅ Load questions
  useEffect(() => {
    let stored = localStorage.getItem("quiz_questions");

    if (questions && questions.length > 0) {
      const shuffled = shuffle(questions).map((q) => ({
        ...q,
        options: shuffle(q.options),
      }));
      setShuffledQuestions(shuffled);
      localStorage.setItem("quiz_questions", JSON.stringify(shuffled));
    } else if (stored) {
      setShuffledQuestions(JSON.parse(stored));
    } else {
      navigate("/");
    }
  }, [questions, navigate]);

  // ⏱ Timer countdown
  useEffect(() => {
    if (!shuffledQuestions.length || selected !== null) return;

    if (timeLeft === 0) {
      handleAnswer(null); // auto-submit if no answer
      return;
    }

    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, selected, shuffledQuestions]);

  const handleAnswer = (ans) => {
    const correctAnswer =
      shuffledQuestions[index].correct || shuffledQuestions[index].answer;

    setSelected(ans);

    if (ans === correctAnswer) {
      setScore((prev) => prev + 1);
      setFeedback("✅ Correct!");
    } else {
      setFeedback(`❌ Wrong! Correct: ${correctAnswer}`);
    }
  };

  const nextQuestion = () => {
    if (index + 1 < shuffledQuestions.length) {
      setIndex((prev) => prev + 1);
      setSelected(null);
      setFeedback("");
      setTimeLeft(20);
    } else {
      setLastResult({
        score,
        total: shuffledQuestions.length,
      });
      localStorage.removeItem("quiz_questions");

      // 🎉 Celebration if score is good
      if (score >= shuffledQuestions.length / 2) {
        confetti();
      }
      navigate("/result");
    }
  };

  if (!shuffledQuestions.length) {
    return <p className="text-white text-center">Loading questions...</p>;
  }

  const currentQ = shuffledQuestions[index];

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-gray-100 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="w-full max-w-2xl bg-white/5 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/10 relative"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        {/* Top Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>
              Question {index + 1} / {shuffledQuestions.length}
            </span>
            <span>Score: {score}</span>
            <span className="text-purple-400">⏱ {timeLeft}s</span>
          </div>
          <ProgressBar
            progress={((index + 1) / shuffledQuestions.length) * 100}
          />
        </div>

        {/* Question */}
        <h2 className="text-2xl mb-6 font-semibold">
          {currentQ.question || currentQ.text}
        </h2>

        {/* Options */}
        <div className="grid gap-4">
          {currentQ.options.map((opt, i) => {
            const isCorrect = opt === currentQ.correct || opt === currentQ.answer;
            const isSelected = selected === opt;

            return (
              <motion.button
                key={i}
                disabled={selected !== null}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleAnswer(opt)}
                className={`px-6 py-3 rounded-xl transition border 
                  ${
                    selected
                      ? isCorrect
                        ? "bg-green-600 border-green-400"
                        : isSelected
                        ? "bg-red-600 border-red-400"
                        : "bg-gray-700 border-gray-600"
                      : "bg-gradient-to-r from-gray-800 to-gray-700 border-white/10 hover:border-purple-400"
                  }`}
              >
                {opt}
              </motion.button>
            );
          })}
        </div>

        {/* Feedback */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className={`mt-6 text-xl font-bold text-center ${
                feedback.includes("✅") ? "text-green-400" : "text-red-400"
              }`}
            >
              {feedback}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next Button */}
        {selected !== null && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="mt-6 w-full py-3 bg-purple-600 rounded-xl font-semibold text-white"
            onClick={nextQuestion}
          >
            {index + 1 < shuffledQuestions.length ? "Next Question" : "See Results"}
          </motion.button>
        )}
      </motion.div>
    </motion.div>
  );
}
