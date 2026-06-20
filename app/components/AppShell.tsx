'use client';

import { useState } from 'react';

import Sidebar from './Sidebar';

import DashboardPage from '../modules/dashboard/DashboardPage';
import GoalsPage from '../modules/goals/GoalsPage';
import FlashcardsPage from '../modules/flashcards/FlashcardsPage';
import FocusPage from '../modules/focus/FocusPage';

export default function AppShell() {
  const [page, setPage] = useState('dashboard');

  return (
    <div className="h-screen flex bg-zinc-950 text-white">
      <Sidebar page={page} setPage={setPage} />

      <main className="flex-1 p-8 overflow-auto">
        {page === 'dashboard' && <DashboardPage />}

        {page === 'goals' && <GoalsPage />}

        {page === 'flashcards' && <FlashcardsPage />}

        {page === 'focus' && <FocusPage />}
      </main>
    </div>
  );
}
