'use client';

import { useState } from 'react';

export default function FocusPage() {
  const [seconds, setSeconds] = useState(1500);

  return (
    <div>
      <h1 className="text-4xl font-bold">Focus Center</h1>

      <div className="mt-8 bg-zinc-900 rounded-2xl p-10">
        <h2 className="text-7xl font-bold">
          {Math.floor(seconds / 60)}:
          {(seconds % 60).toString().padStart(2, '0')}
        </h2>

        <button
          className="
          mt-6
          bg-cyan-500
          text-black
          px-6
          py-3
          rounded-xl"
        >
          Iniciar
        </button>
      </div>
    </div>
  );
}
