import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { Link } from "react-router-dom";
import { useWindowSize } from "react-use";

export default function Result({ lastResult }) {
  const { width, height } = useWindowSize();

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-gray-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Confetti width={width} height={height} />
      <motion.h1
        className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        🎉 Quiz Finished!
      </motion.h1>
      <p className="text-xl mb-8">
        You scored <span className="text-pink-500">{lastResult?.score}</span> /{" "}
        {lastResult?.total}
      </p>

      <Link to="/">
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 font-semibold text-lg shadow-lg"
        >
          Play Again
        </motion.button>
      </Link>
    </motion.div>
  );
}
