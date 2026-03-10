import { useEffect, useState } from 'react';
import { Question } from '../types';

interface QuestionNavigatorProps {
  questions: Question[];
  currentQuestion: number;
  onNext: () => void;
  onPrevious: () => void;
  onStatusChange: (index: number, status: 'attempted' | 'unanswered' | 'next') => void;
}

export function QuestionNavigator({
  questions,
  currentQuestion,
  onNext,
  onPrevious,
  onStatusChange
}: QuestionNavigatorProps) {
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [currentQuestion]);

  useEffect(() => {
    setElapsedTime(0);
  }, [currentQuestion]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="rounded-2xl bg-white p-8 shadow-lg dark:bg-[#13161f] dark:border-2 dark:border-[#1f3d89]/20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Current Question</h2>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1f3d89]/10">
          <span className="material-symbols-outlined text-[#1f3d89] text-lg">timer</span>
          <span className="text-base font-mono font-bold text-[#1f3d89]">{formatTime(elapsedTime)}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-base font-bold text-slate-500">Progress</span>
          <span className="text-base font-black text-[#1f3d89]">
            Question {currentQuestion + 1} of {questions.length}
          </span>
        </div>
        <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden dark:bg-slate-700">
          <div
            className="h-full bg-[#1f3d89] transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 text-right">
          <span className="text-sm font-bold text-slate-400">{Math.round(progress)}% Complete</span>
        </div>
      </div>

      {/* Question Number Display */}
      <div className="mb-8 flex items-center justify-center">
        <div className="relative">
          <div className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-[#1f3d89] to-[#2d5ab8] text-white shadow-2xl shadow-[#1f3d89]/40">
            <div className="text-center">
              <p className="text-sm font-bold opacity-90 mb-1">Question</p>
              <p className="text-6xl font-black leading-none">{currentQuestion + 1}</p>
              <p className="text-sm font-medium opacity-80 mt-1">of {questions.length}</p>
            </div>
          </div>
          {currentQ?.status && (
            <div className="absolute -top-2 -right-2 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-xl dark:bg-[#13161f] border-4 border-[#1f3d89]">
              <span className={`material-symbols-outlined text-2xl ${
                currentQ.status === 'attempted' ? 'text-green-500' :
                currentQ.status === 'unanswered' ? 'text-red-500' :
                'text-blue-500'
              }`}>
                {currentQ.status === 'attempted' ? 'check_circle' :
                 currentQ.status === 'unanswered' ? 'cancel' :
                 'bookmark'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-4 mb-6">
        <button
          onClick={() => onStatusChange(currentQuestion, 'attempted')}
          className="w-full flex items-center justify-center gap-3 rounded-xl bg-green-500 px-6 py-4 text-base font-bold text-white hover:bg-green-600 transition-colors shadow-lg"
        >
          <span className="material-symbols-outlined text-xl">check_circle</span>
          Mark as Attempted
        </button>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => onStatusChange(currentQuestion, 'unanswered')}
            className="flex items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-3 text-sm font-bold text-white hover:bg-red-600 transition-colors shadow-md"
          >
            <span className="material-symbols-outlined text-lg">cancel</span>
            Skip
          </button>
          <button
            onClick={() => onStatusChange(currentQuestion, 'next')}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-4 py-3 text-sm font-bold text-white hover:bg-blue-600 transition-colors shadow-md"
          >
            <span className="material-symbols-outlined text-lg">bookmark</span>
            Mark
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={onPrevious}
          disabled={currentQuestion === 0}
          className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#1f3d89] px-6 py-4 text-base font-bold text-[#1f3d89] hover:bg-[#1f3d89]/5 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
          Previous
        </button>
        <button
          onClick={onNext}
          disabled={currentQuestion === questions.length - 1}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#1f3d89] px-6 py-4 text-base font-bold text-white hover:bg-[#1f3d89]/90 transition-colors disabled:opacity-30 disabled:cursor-not-allowed shadow-lg"
        >
          Next
          <span className="material-symbols-outlined text-xl">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}
