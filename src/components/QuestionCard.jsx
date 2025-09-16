import React from "react";
import { motion } from "framer-motion";

export default function QuestionCard({ question, onAnswer }) {
  return (
    <motion.div
      className="bg-gray-800 p-6 rounded-2xl shadow-lg"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-xl font-semibold mb-4 text-indigo-300">
        {question.text}
      </h2>
      <div className="grid grid-cols-1 gap-3">
        {question.options.map((opt, idx) => (
          <motion.button
            key={idx}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gray-700 py-2 px-4 rounded-lg hover:bg-indigo-600 transition"
            onClick={() => onAnswer(opt === question.answer)}
          >
            {opt}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
