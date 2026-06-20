'use client';

import { useState } from 'react';

interface Goal {
  id: number;
  title: string;
  progress: number;
}

export default function GoalsPage() {
  const [goalTitle, setGoalTitle] = useState('');

  const [goals, setGoals] = useState<Goal[]>([]);

  function createGoal() {
    if (!goalTitle.trim()) return;

    setGoals([
      ...goals,
      {
        id: Date.now(),
        title: goalTitle,
        progress: 0,
      },
    ]);

    setGoalTitle('');
  }

  function increaseProgress(id: number) {
    setGoals(
      goals.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              progress: Math.min(goal.progress + 10, 100),
            }
          : goal
      )
    );
  }

  function removeGoal(id: number) {
    setGoals(goals.filter((goal) => goal.id !== id));
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Metas</h1>

      <div className="flex gap-3 mb-8">
        <input
          value={goalTitle}
          onChange={(e) => setGoalTitle(e.target.value)}
          placeholder="Nova meta..."
          className="
          bg-zinc-900
          border
          border-zinc-800
          rounded-xl
          px-4
          py-3
          flex-1"
        />

        <button
          onClick={createGoal}
          className="
          bg-cyan-500
          text-black
          px-5
          rounded-xl
          font-semibold"
        >
          Criar
        </button>
      </div>

      <div className="space-y-4">
        {goals.map((goal) => (
          <div
            key={goal.id}
            className="
            bg-zinc-900
            border
            border-zinc-800
            rounded-2xl
            p-5"
          >
            <div className="flex justify-between">
              <h3 className="font-semibold">{goal.title}</h3>

              <button
                onClick={() => removeGoal(goal.id)}
                className="text-red-400"
              >
                Excluir
              </button>
            </div>

            <div className="mt-4 h-3 bg-zinc-800 rounded-full">
              <div
                className="
                h-full
                bg-cyan-500
                rounded-full"
                style={{
                  width: goal.progress + '%',
                }}
              />
            </div>

            <div className="flex justify-between mt-3">
              <span>{goal.progress}%</span>

              <button
                onClick={() => increaseProgress(goal.id)}
                className="text-cyan-400"
              >
                +10%
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
