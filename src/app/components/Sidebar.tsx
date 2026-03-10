import { Question } from '../types';

interface SidebarProps {
  questions?: Question[];
  examStarted?: boolean;
}

export function Sidebar({ questions = [], examStarted = false }: SidebarProps) {
  const calculateStats = () => {
    if (questions.length === 0) {
      return {
        avgStress: 34,
        peakStress: 78,
        duration: '00:42:15'
      };
    }

    const avgStress = Math.round(
      questions.reduce((sum, q) => sum + q.stressLevel, 0) / questions.length
    );
    const peakStress = Math.max(...questions.map(q => q.stressLevel));
    const totalSeconds = questions.reduce((sum, q) => sum + q.timeSpent, 0);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const duration = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    return { avgStress, peakStress, duration };
  };

  const stats = calculateStats();

  return (
    <aside className="w-full shrink-0 lg:w-64">
      <nav className="flex flex-col gap-2">
        <a 
          className="flex items-center gap-3 rounded-xl bg-[#1f3d89] px-4 py-3 text-white shadow-lg shadow-[#1f3d89]/20" 
          href="#"
        >
          <span className="material-symbols-outlined">leaderboard</span>
          <span className="font-medium">Live View</span>
        </a>
        <a 
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-[#1f3d89]/5 hover:text-[#1f3d89] transition-all dark:text-slate-400" 
          href="#"
        >
          <span className="material-symbols-outlined">analytics</span>
          <span className="font-medium">Analytics</span>
        </a>
        <a 
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-[#1f3d89]/5 hover:text-[#1f3d89] transition-all dark:text-slate-400" 
          href="#"
        >
          <span className="material-symbols-outlined">history</span>
          <span className="font-medium">History</span>
        </a>
        <a 
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-[#1f3d89]/5 hover:text-[#1f3d89] transition-all dark:text-slate-400" 
          href="#"
        >
          <span className="material-symbols-outlined">person</span>
          <span className="font-medium">Students</span>
        </a>
      </nav>
      <div className="mt-8 rounded-2xl bg-[#1f3d89]/5 p-6 dark:bg-[#1f3d89]/10">
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#1f3d89]/60">
          {examStarted ? 'Active Session' : 'Session Stats'}
        </h3>
        <div className="mt-4 flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Average Stress</span>
            <span className="font-bold text-[#1f3d89]">{stats.avgStress}%</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Peak Stress</span>
            <span className="font-bold text-red-500">{stats.peakStress}%</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Duration</span>
            <span className="font-bold">{stats.duration}</span>
          </div>
          {questions.length > 0 && (
            <div className="flex items-center justify-between text-sm pt-2 border-t border-[#1f3d89]/10">
              <span className="text-slate-500">Questions Done</span>
              <span className="font-bold text-green-600">
                {questions.filter(q => q.status === 'attempted').length}/{questions.length}
              </span>
            </div>
          )}
        </div>
        <button className="mt-6 w-full rounded-lg border border-[#1f3d89]/20 bg-white py-2 text-sm font-bold text-[#1f3d89] hover:bg-[#1f3d89]/5 dark:bg-[#13161f]">
          View Full Report
        </button>
      </div>
    </aside>
  );
}