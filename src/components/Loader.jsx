import React from "react";
import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900">
      <motion.div
        className="w-16 h-16 border-4 border-t-transparent border-indigo-500 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      />
      <motion.p
        className="mt-4 text-indigo-400 text-lg"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Preparing the challenge...
      </motion.p>
    </div>
  );
}
