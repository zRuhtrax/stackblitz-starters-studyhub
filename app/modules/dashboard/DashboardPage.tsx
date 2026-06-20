export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold">Dashboard</h1>

      <p className="text-zinc-400 mt-2">
        Menos abas, menos distrações, mais aprendizado.
      </p>

      <div className="grid grid-cols-4 gap-4 mt-8">
        <StatCard title="XP Total" value="0" />
        <StatCard title="Nível" value="1" />
        <StatCard title="Streak" value="0 dias" />
        <StatCard title="Tempo Estudado" value="0 min" />
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
      <p className="text-zinc-400 text-sm">{title}</p>

      <h3 className="text-3xl font-bold mt-2">{value}</h3>
    </div>
  );
}
