import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardHeader } from './components/DashboardHeader';
import { MetricsGrid } from './components/MetricsGrid';
import { GSRChart } from './components/GSRChart';
import { StressEvents } from './components/StressEvents';
import { Footer } from './components/Footer';
import { QuestionSetupModal } from './components/QuestionSetupModal';
import { QuestionChecklist } from './components/QuestionChecklist';
import { QuestionNavigator } from './components/QuestionNavigator';
import { Question } from './types';

export default function App() {
  const [showSetupModal, setShowSetupModal] = useState(false);
  const [examStarted, setExamStarted] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());

  // Initialize questions when number is submitted
  const handleSetupSubmit = (numQuestions: number) => {
    const initialQuestions: Question[] = Array.from({ length: numQuestions }, (_, i) => ({
      id: i + 1,
      status: null,
      timeSpent: 0,
      stressLevel: 0,
      startTime: undefined
    }));
    setQuestions(initialQuestions);
    setShowSetupModal(false);
    setExamStarted(true);
    setCurrentQuestion(0);
    setQuestionStartTime(Date.now());
  };

  // Simulate stress level updates
  useEffect(() => {
    if (!examStarted || questions.length === 0) return;

    const interval = setInterval(() => {
      setQuestions(prev => {
        const updated = [...prev];
        const currentQ = updated[currentQuestion];
        
        if (currentQ) {
          // Calculate time spent on current question
          const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
          
          // Simulate stress level based on time and question difficulty
          // Higher questions might have higher stress
          const baseStress = 20 + (currentQuestion / questions.length) * 30;
          const timeStress = Math.min(timeSpent * 2, 30); // Stress increases with time
          const randomVariation = Math.random() * 20 - 10;
          const stressLevel = Math.max(0, Math.min(100, baseStress + timeStress + randomVariation));
          
          updated[currentQuestion] = {
            ...currentQ,
            timeSpent,
            stressLevel: Math.round(stressLevel)
          };
        }
        
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [examStarted, currentQuestion, questionStartTime, questions.length]);

  const handleStatusChange = (index: number, status: 'attempted' | 'unanswered' | 'next') => {
    setQuestions(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], status };
      return updated;
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setQuestionStartTime(Date.now());
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
      setQuestionStartTime(Date.now());
    }
  };

  const handleQuestionSelect = (index: number) => {
    setCurrentQuestion(index);
    setQuestionStartTime(Date.now());
  };

  const handleStartExam = () => {
    setShowSetupModal(true);
  };

  const handleEndSession = () => {
    if (confirm('Are you sure you want to end this exam session? All progress will be recorded.')) {
      setExamStarted(false);
      // Keep questions data for review but stop tracking
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f6f8] dark:bg-[#0a0d14] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Header />
      
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row">
          <Sidebar questions={questions} examStarted={examStarted} />
          
          <main className="flex-1 space-y-8">
            <DashboardHeader 
              examStarted={examStarted}
              onEndSession={handleEndSession}
              onStartExam={handleStartExam}
            />

            {examStarted && questions.length > 0 ? (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <QuestionNavigator
                      questions={questions}
                      currentQuestion={currentQuestion}
                      onNext={handleNextQuestion}
                      onPrevious={handlePreviousQuestion}
                      onStatusChange={handleStatusChange}
                    />
                  </div>
                  <div>
                    <MetricsGrid currentQuestion={questions[currentQuestion]} />
                  </div>
                </div>

                <GSRChart questions={questions} currentQuestion={currentQuestion} />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <QuestionChecklist
                    questions={questions}
                    currentQuestion={currentQuestion}
                    onQuestionSelect={handleQuestionSelect}
                    onStatusChange={handleStatusChange}
                  />
                  <StressEvents questions={questions} />
                </div>
              </>
            ) : !examStarted && questions.length > 0 ? (
              <>
                <div className="rounded-2xl bg-white p-10 shadow-lg dark:bg-[#13161f] dark:border-2 dark:border-[#1f3d89]/20 text-center">
                  <div className="flex items-center justify-center mb-6">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/20">
                      <span className="material-symbols-outlined text-6xl">check_circle</span>
                    </div>
                  </div>
                  <h2 className="text-3xl font-black mb-3">Exam Session Completed</h2>
                  <p className="text-lg text-slate-500 mb-8">Review your performance and stress analysis below</p>
                </div>

                <GSRChart questions={questions} currentQuestion={currentQuestion} />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <QuestionChecklist
                    questions={questions}
                    currentQuestion={currentQuestion}
                    onQuestionSelect={handleQuestionSelect}
                    onStatusChange={handleStatusChange}
                  />
                  <StressEvents questions={questions} />
                </div>
              </>
            ) : (
              <>
                <MetricsGrid />
                <GSRChart questions={[]} currentQuestion={0} />
                <StressEvents />
              </>
            )}
          </main>
        </div>
      </div>
      
      <Footer />

      <QuestionSetupModal
        isOpen={showSetupModal}
        onSubmit={handleSetupSubmit}
      />
    </div>
  );
}