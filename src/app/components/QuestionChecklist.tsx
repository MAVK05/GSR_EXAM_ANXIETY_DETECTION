import { Question } from '../types';

interface QuestionChecklistProps {
  questions: Question[];
  currentQuestion: number;
  onQuestionSelect: (index: number) => void;
  onStatusChange: (index: number, status: 'attempted' | 'unanswered' | 'next') => void;
}

export function QuestionChecklist({ 
  questions, 
  currentQuestion, 
  onQuestionSelect,
  onStatusChange 
}: QuestionChecklistProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'attempted':
        return 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/30';
      case 'unanswered':
        return 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900/30';
      case 'next':
        return 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-900/30';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'attempted':
        return 'check_circle';
      case 'unanswered':
        return 'cancel';
      case 'next':
        return 'arrow_forward';
      default:
        return 'radio_button_unchecked';
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStressLevelBadge = (stressLevel: number) => {
    if (stressLevel >= 70) {
      return <span className="px-2 py-1 rounded text-xs font-bold bg-red-500 text-white">High Stress</span>;
    } else if (stressLevel >= 40) {
      return <span className="px-2 py-1 rounded text-xs font-bold bg-amber-500 text-white">Medium</span>;
    } else if (stressLevel > 0) {
      return <span className="px-2 py-1 rounded text-xs font-bold bg-green-500 text-white">Low</span>;
    }
    return null;
  };

  const peakStressQuestion = questions.reduce((max, q, idx) => 
    q.stressLevel > (questions[max]?.stressLevel || 0) ? idx : max, 0
  );

  return (
    <div className="rounded-2xl bg-white p-8 shadow-lg dark:bg-[#13161f] dark:border-2 dark:border-[#1f3d89]/20">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Question Tracker</h2>
        <div className="flex items-center gap-2 text-base">
          <span className="text-slate-500 font-medium">
            Progress: <span className="font-bold text-[#1f3d89]">{questions.filter(q => q.status === 'attempted').length}/{questions.length}</span>
          </span>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-3 gap-3 text-sm">
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-green-50 dark:bg-green-900/10">
          <div className="h-3 w-3 rounded-full bg-green-500"></div>
          <span className="font-bold text-green-700 dark:text-green-400">
            {questions.filter(q => q.status === 'attempted').length} Attempted
          </span>
        </div>
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/10">
          <div className="h-3 w-3 rounded-full bg-red-500"></div>
          <span className="font-bold text-red-700 dark:text-red-400">
            {questions.filter(q => q.status === 'unanswered').length} Unanswered
          </span>
        </div>
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-blue-50 dark:bg-blue-900/10">
          <div className="h-3 w-3 rounded-full bg-blue-500"></div>
          <span className="font-bold text-blue-700 dark:text-blue-400">
            {questions.filter(q => q.status === 'next').length} Marked
          </span>
        </div>
      </div>

      <div className="max-h-[500px] overflow-y-auto space-y-3 pr-2">
        {questions.map((question, index) => (
          <div
            key={index}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer hover:shadow-md ${
              currentQuestion === index
                ? 'border-[#1f3d89] bg-[#1f3d89]/5 shadow-md'
                : 'border-slate-200 dark:border-slate-700'
            } ${question.status ? getStatusColor(question.status) : ''}`}
            onClick={() => onQuestionSelect(index)}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1f3d89] text-white font-bold">
              {index + 1}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  Question {index + 1}
                  {index === peakStressQuestion && question.stressLevel > 0 && (
                    <span className="ml-2 text-xs bg-red-500 text-white px-2 py-0.5 rounded">
                      ⚠️ Peak Stress
                    </span>
                  )}
                </span>
                {question.timeSpent > 0 && (
                  <span className="text-xs font-mono font-bold text-slate-500">
                    ⏱️ {formatTime(question.timeSpent)}
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                {question.status && (
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">
                      {getStatusIcon(question.status)}
                    </span>
                    <span className="text-xs font-bold capitalize">{question.status}</span>
                  </div>
                )}
                {question.stressLevel > 0 && getStressLevelBadge(question.stressLevel)}
              </div>
            </div>

            {currentQuestion === index && (
              <div className="flex gap-1">
                <button
                  onClick={(e) => { e.stopPropagation(); onStatusChange(index, 'attempted'); }}
                  className="p-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-colors"
                  title="Mark as Attempted"
                >
                  <span className="material-symbols-outlined text-sm">check</span>
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onStatusChange(index, 'unanswered'); }}
                  className="p-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
                  title="Mark as Unanswered"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onStatusChange(index, 'next'); }}
                  className="p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
                  title="Mark for Next"
                >
                  <span className="material-symbols-outlined text-sm">bookmark</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}