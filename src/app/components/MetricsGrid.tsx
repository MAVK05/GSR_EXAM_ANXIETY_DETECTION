import { Question } from '../types';

interface MetricsGridProps {
  currentQuestion?: Question;
}

export function MetricsGrid({ currentQuestion }: MetricsGridProps) {
  const getStressLevel = () => {
    if (!currentQuestion || currentQuestion.stressLevel === 0) {
      return { level: 'Elevated', color: 'text-amber-500', icon: 'warning', iconColor: 'border-amber-500 text-amber-500' };
    }
    
    if (currentQuestion.stressLevel >= 70) {
      return { level: 'Critical', color: 'text-red-500', icon: 'error', iconColor: 'border-red-500 text-red-500' };
    } else if (currentQuestion.stressLevel >= 40) {
      return { level: 'Elevated', color: 'text-amber-500', icon: 'warning', iconColor: 'border-amber-500 text-amber-500' };
    } else {
      return { level: 'Normal', color: 'text-green-500', icon: 'check_circle', iconColor: 'border-green-500 text-green-500' };
    }
  };

  const stress = getStressLevel();
  const gsrValue = currentQuestion?.stressLevel ? (1.4 + (currentQuestion.stressLevel / 100) * 2).toFixed(1) : '2.4';
  const heartRate = currentQuestion?.stressLevel ? Math.round(60 + (currentQuestion.stressLevel / 100) * 40) : 84;

  return (
    <div className="grid grid-cols-1 gap-6">
      {/* Current Stress Level */}
      <div className="rounded-2xl bg-white p-8 shadow-lg dark:bg-[#13161f] dark:border-2 dark:border-[#1f3d89]/20">
        <p className="text-sm font-bold text-slate-500 mb-4">Current Stress Level</p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-5xl font-black text-[#1f3d89] block leading-none">{stress.level}</span>
            <p className={`text-base font-bold ${stress.color} mt-3`}>
              {currentQuestion?.stressLevel ? `${currentQuestion.stressLevel}%` : 'Increasing Trend'}
            </p>
          </div>
          <div className={`h-16 w-16 rounded-full border-4 flex items-center justify-center shrink-0 ${stress.iconColor}`}>
            <span className="material-symbols-outlined text-3xl">{stress.icon}</span>
          </div>
        </div>
      </div>

      {/* GSR Signal */}
      <div className="rounded-2xl bg-white p-8 shadow-lg dark:bg-[#13161f] dark:border-2 dark:border-[#1f3d89]/20">
        <p className="text-sm font-bold text-slate-500 mb-4">GSR Signal (Skin Cond.)</p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-5xl font-black text-slate-900 dark:text-slate-100 leading-none block">
              {gsrValue} <span className="text-2xl font-normal text-slate-400">μS</span>
            </span>
            <p className="text-base font-bold text-green-500 mt-3">+0.2% from start</p>
          </div>
          <div className="h-16 w-16 rounded-full bg-[#1f3d89]/10 flex items-center justify-center text-[#1f3d89] shrink-0">
            <span className="material-symbols-outlined text-3xl">bolt</span>
          </div>
        </div>
      </div>

      {/* Heart Rate */}
      <div className="rounded-2xl bg-white p-8 shadow-lg dark:bg-[#13161f] dark:border-2 dark:border-[#1f3d89]/20">
        <p className="text-sm font-bold text-slate-500 mb-4">Heart Rate (Sync)</p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-5xl font-black text-slate-900 dark:text-slate-100 leading-none block">
              {heartRate} <span className="text-2xl font-normal text-slate-400">BPM</span>
            </span>
            <p className="text-base font-bold text-slate-400 mt-3">Synchronized</p>
          </div>
          <div className="h-16 w-16 rounded-full bg-red-100 flex items-center justify-center text-red-500 dark:bg-red-900/20 shrink-0">
            <span className="material-symbols-outlined text-3xl">favorite</span>
          </div>
        </div>
      </div>
    </div>
  );
}