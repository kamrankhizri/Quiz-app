import React from "react";
import { Link } from "react-router-dom";

export default function Review({ lastResult }) {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-indigo-400">Review</h2>
      <p className="text-gray-400 mb-6">
        You scored {lastResult?.score} out of {lastResult?.total}.
      </p>
      <Link to="/">
        <button className="px-5 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700">
          Back to Home
        </button>
      </Link>
    </div>
  );
}
