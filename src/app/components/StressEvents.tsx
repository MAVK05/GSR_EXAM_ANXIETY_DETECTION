import { Question } from '../types';

interface StressEventsProps {
  questions?: Question[];
}

export function StressEvents({ questions = [] }: StressEventsProps) {
  const generateEvents = () => {
    if (questions.length === 0) {
      return [
        {
          type: 'critical',
          icon: 'priority_high',
          title: 'Critical Spike Detected',
          time: '10:39:24',
          description: 'GSR jumped from 1.8 to 3.4 μS within 10 seconds.',
          bgClass: 'bg-red-50/30 dark:bg-red-900/10',
          borderClass: 'border-red-100 dark:border-red-900/20',
          iconBgClass: 'bg-red-500'
        },
        {
          type: 'warning',
          icon: 'trending_up',
          title: 'Prolonged Elevation',
          time: '10:37:15',
          description: 'Student showing consistent elevated stress markers for >2 mins.',
          bgClass: 'bg-amber-50/30 dark:bg-amber-900/10',
          borderClass: 'border-amber-100 dark:border-amber-900/20',
          iconBgClass: 'bg-amber-500'
        },
        {
          type: 'info',
          icon: 'flag',
          title: 'Session Start',
          time: '10:00:00',
          description: 'Calibration complete. Baseline established at 1.4 μS.',
          bgClass: 'bg-slate-50 dark:bg-slate-800/50',
          borderClass: 'border-slate-100 dark:border-slate-700/50',
          iconBgClass: 'bg-[#1f3d89]'
        }
      ];
    }

    const events = [];

    // Find peak stress question
    const peakIdx = questions.reduce((max, q, idx) => 
      q.stressLevel > (questions[max]?.stressLevel || 0) ? idx : max, 0
    );
    
    if (questions[peakIdx]?.stressLevel >= 70) {
      events.push({
        type: 'critical',
        icon: 'priority_high',
        title: `Critical Stress on Question ${peakIdx + 1}`,
        time: 'Recent',
        description: `Peak stress level of ${questions[peakIdx].stressLevel}% detected. Student may need intervention.`,
        bgClass: 'bg-red-50/30 dark:bg-red-900/10',
        borderClass: 'border-red-100 dark:border-red-900/20',
        iconBgClass: 'bg-red-500'
      });
    }

    // Find questions with prolonged time
    const slowQuestions = questions.filter((q, idx) => q.timeSpent > 120 && q.status !== null);
    if (slowQuestions.length > 0) {
      const slowIdx = questions.indexOf(slowQuestions[slowQuestions.length - 1]);
      events.push({
        type: 'warning',
        icon: 'schedule',
        title: `Extended Time on Question ${slowIdx + 1}`,
        time: 'Recent',
        description: `Student spent ${Math.floor(slowQuestions[slowQuestions.length - 1].timeSpent / 60)} minutes on this question.`,
        bgClass: 'bg-amber-50/30 dark:bg-amber-900/10',
        borderClass: 'border-amber-100 dark:border-amber-900/20',
        iconBgClass: 'bg-amber-500'
      });
    }

    // Add session start
    events.push({
      type: 'info',
      icon: 'flag',
      title: 'Exam Session Started',
      time: 'Start',
      description: `Monitoring ${questions.length} questions. Baseline stress established.`,
      bgClass: 'bg-slate-50 dark:bg-slate-800/50',
      borderClass: 'border-slate-100 dark:border-slate-700/50',
      iconBgClass: 'bg-[#1f3d89]'
    });

    return events;
  };

  const events = generateEvents();

  return (
    <div className="rounded-2xl bg-white p-8 shadow-lg dark:bg-[#13161f] dark:border-2 dark:border-[#1f3d89]/20">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Stress Event Log</h2>
        <span className="rounded-full bg-[#1f3d89]/10 px-4 py-2 text-sm font-bold text-[#1f3d89]">
          {events.length} Events
        </span>
      </div>

      <div className="space-y-4">
        {events.map((event, index) => (
          <div 
            key={index}
            className={`flex items-center gap-4 rounded-xl border p-4 ${event.bgClass} ${event.borderClass}`}
          >
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${event.iconBgClass} text-white`}>
              <span className="material-symbols-outlined">{event.icon}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="font-bold text-slate-900 dark:text-slate-100">{event.title}</p>
                <span className="text-xs font-medium text-slate-400">{event.time}</span>
              </div>
              <p className="text-sm text-slate-500">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}