interface DashboardHeaderProps {
  examStarted: boolean;
  onEndSession: () => void;
  onStartExam?: () => void;
}

export function DashboardHeader({ examStarted, onEndSession, onStartExam }: DashboardHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-white p-8 shadow-lg dark:bg-[#13161f] dark:border-2 dark:border-[#1f3d89]/20">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
          Live Stress Monitoring Dashboard
        </h1>
        <p className="mt-2 text-base text-slate-500">
          Student: <span className="font-semibold text-[#1f3d89]">Alex Johnson</span> | Session ID:{' '}
          <span className="font-mono text-sm">#88291-EXAM</span>
        </p>
      </div>
      <div className="flex gap-4">
        {examStarted ? (
          <>
            <div className="flex items-center gap-3 rounded-full bg-green-100 px-5 py-3 text-base font-bold text-green-700 dark:bg-green-900/30 dark:text-green-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Exam in Progress
            </div>
            <button 
              onClick={onEndSession}
              className="rounded-xl bg-red-50 px-6 py-3 text-base font-bold text-red-600 hover:bg-red-100 dark:bg-red-900/20 transition-colors"
            >
              End Session
            </button>
          </>
        ) : (
          <button 
            onClick={onStartExam}
            className="flex items-center gap-2 rounded-xl bg-[#1f3d89] px-8 py-3 text-base font-bold text-white hover:bg-[#1f3d89]/90 transition-colors shadow-xl shadow-[#1f3d89]/30"
          >
            <span className="material-symbols-outlined text-xl">play_arrow</span>
            Start New Exam
          </button>
        )}
      </div>
    </div>
  );
}