"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-gray-500">Bộ đếm (Client Component)</p>
      <div className="flex items-center gap-4">
        <button
          onClick={() => setCount(count - 1)}
          className="bg-gray-200 hover:bg-gray-300 w-10 h-10 rounded-lg text-xl font-bold transition-colors"
          aria-label="Giảm"
        >
          −
        </button>
        <span className="text-2xl font-bold w-12 text-center tabular-nums">
          {count}
        </span>
        <button
          onClick={() => setCount(count + 1)}
          className="bg-blue-600 hover:bg-blue-700 text-white w-10 h-10 rounded-lg text-xl font-bold transition-colors"
          aria-label="Tăng"
        >
          +
        </button>
      </div>
      <button
        onClick={() => setCount(0)}
        className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
      >
        Reset
      </button>
    </div>
  );
}
