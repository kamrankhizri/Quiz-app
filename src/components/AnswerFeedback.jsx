import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AnswerFeedback({ feedback }) {
  return (
    <AnimatePresence>
      {feedback && (
        <motion.div
          key={feedback.message}
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: -50 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 150 }}
          className={`fixed bottom-20 left-1/2 transform -translate-x-1/2 
                     px-6 py-3 rounded-xl shadow-lg text-lg font-bold
                     ${feedback.type === "correct" 
                        ? "bg-green-600 text-white" 
                        : "bg-red-600 text-white"}`}
        >
          {feedback.message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
