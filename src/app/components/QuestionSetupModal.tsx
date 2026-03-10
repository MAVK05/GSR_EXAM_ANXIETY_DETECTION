import { useState } from 'react';

interface QuestionSetupModalProps {
  onSubmit: (numQuestions: number) => void;
  isOpen: boolean;
}

export function QuestionSetupModal({ onSubmit, isOpen }: QuestionSetupModalProps) {
  const [numQuestions, setNumQuestions] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(numQuestions);
    if (num > 0 && num <= 100) {
      onSubmit(num);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl dark:bg-[#13161f] dark:border dark:border-[#1f3d89]/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1f3d89] text-white">
            <span className="material-symbols-outlined text-3xl">quiz</span>
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">Exam Setup</h2>
            <p className="text-sm text-slate-500">Configure your exam session</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="numQuestions" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
              Number of Questions
            </label>
            <input
              type="number"
              id="numQuestions"
              min="1"
              max="100"
              value={numQuestions}
              onChange={(e) => setNumQuestions(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-lg font-bold text-slate-900 focus:border-[#1f3d89] focus:outline-none focus:ring-2 focus:ring-[#1f3d89]/20 dark:bg-[#13161f] dark:border-slate-700 dark:text-slate-100"
              placeholder="Enter number (1-100)"
              autoFocus
              required
            />
            <p className="mt-2 text-xs text-slate-500">Maximum 100 questions allowed</p>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#1f3d89] px-6 py-3 font-bold text-white hover:bg-[#1f3d89]/90 transition-colors shadow-lg shadow-[#1f3d89]/20"
          >
            Start Exam Session
          </button>
        </form>
      </div>
    </div>
  );
}
