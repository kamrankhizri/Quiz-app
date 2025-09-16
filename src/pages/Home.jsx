import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home({ total }) {
  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center text-gray-100 bg-gradient-to-br from-black via-gray-900 to-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.h1
        className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-400"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        🚀 Ultimate Dark Quiz
      </motion.h1>
      <p className="mb-8 text-gray-400">Total Questions: {total}</p>

      <Link to="/quiz">
        <motion.button
          whileHover={{ scale: 1.1, boxShadow: "0 0 20px #f472b6" }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 font-semibold text-lg shadow-lg"
        >
          Start Quiz
        </motion.button>
      </Link>
    </motion.div>
  );
}
