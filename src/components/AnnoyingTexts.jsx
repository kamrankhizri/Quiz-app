import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const annoyingMessages = [
  "😏 Too slow?",
  "🔥 This is hard, right?",
  "😂 Oops, wrong again?",
  "👀 Tick tock... time’s running!",
  "Kamran is mad 🤯", // As you asked
];

export default function AnnoyingTexts() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setMessage(
        annoyingMessages[Math.floor(Math.random() * annoyingMessages.length)]
      );
      setTimeout(() => setMessage(""), 2000); // disappear after 2s
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: -40, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -40, scale: 0.8 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
          className="fixed top-12 left-1/2 transform -translate-x-1/2 
                     bg-gradient-to-r from-pink-600 via-red-600 to-yellow-500 
                     px-6 py-3 rounded-xl shadow-xl text-white text-lg font-bold"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
