'use client';

interface SidebarProps {
  page: string;
  setPage: (page: string) => void;
}

export default function Sidebar({ page, setPage }: SidebarProps) {
  const menuItems = [
    {
      id: 'dashboard',
      label: '🏠 Dashboard',
    },
    {
      id: 'goals',
      label: '🎯 Metas',
    },
    {
      id: 'flashcards',
      label: '🧠 Flashcards',
    },
    {
      id: 'focus',
      label: '⏳ Focus Center',
    },
  ];

  return (
    <aside className="w-72 bg-zinc-950 border-r border-zinc-800 p-6">
      <div className="mb-10">
        <h1 className="text-3xl font-bold">
          StudyHub
          <span className="text-cyan-400"> OS</span>
        </h1>

        <p className="text-zinc-500 text-sm mt-2">Learning Operating System</p>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            className={`
              w-full
              text-left
              p-3
              rounded-xl
              transition-all
              duration-200

              ${
                page === item.id
                  ? 'bg-cyan-500 text-black font-semibold'
                  : 'hover:bg-zinc-900'
              }
            `}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-10">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <p className="text-sm text-zinc-400">Filosofia</p>

          <p className="mt-2 text-sm">
            Menos abas, menos distrações, mais aprendizado.
          </p>
        </div>
      </div>
    </aside>
  );
}
