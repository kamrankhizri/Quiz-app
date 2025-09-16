import React from "react";
import { motion } from "framer-motion";

export default function ProgressBar({ progress }) {
  return (
    <div className="w-full bg-gray-700 rounded-full h-3 mt-4">
      <motion.div
        className="bg-indigo-500 h-3 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5 }}
      />
    </div>
  );
}
