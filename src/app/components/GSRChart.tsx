import { Question } from '../types';

interface GSRChartProps {
  questions: Question[];
  currentQuestion: number;
}

export function GSRChart({ questions, currentQuestion }: GSRChartProps) {
  // Generate path data points based on questions
  const generatePathData = () => {
    if (questions.length === 0) {
      return {
        areaPath: 'M0,220 C100,210 150,280 200,240 C250,200 300,50 350,80 C400,110 450,200 500,180 C550,160 600,20 650,40 C700,60 750,150 800,130 L800,300 L0,300 Z',
        linePath: 'M0,220 C100,210 150,280 200,240 C250,200 300,50 350,80 C400,110 450,200 500,180 C550,160 600,20 650,40 C700,60 750,150 800,130'
      };
    }

    const width = 800;
    const height = 300;
    const padding = 50;
    
    const points = questions.map((q, i) => {
      const x = (i / Math.max(questions.length - 1, 1)) * (width - 2 * padding) + padding;
      const y = height - padding - ((q.stressLevel / 100) * (height - 2 * padding));
      return { x, y };
    });

    // Create smooth curve path
    let linePath = `M${points[0]?.x || 0},${points[0]?.y || 220}`;
    for (let i = 0; i < points.length - 1; i++) {
      const xc = (points[i].x + points[i + 1].x) / 2;
      const yc = (points[i].y + points[i + 1].y) / 2;
      linePath += ` Q${points[i].x},${points[i].y} ${xc},${yc}`;
    }
    if (points.length > 1) {
      const last = points[points.length - 1];
      linePath += ` T${last.x},${last.y}`;
    }

    const areaPath = `${linePath} L${width - padding},${height} L${padding},${height} Z`;

    return { areaPath, linePath, points };
  };

  const { areaPath, linePath, points = [] } = generatePathData();

  // Find peak stress question
  const peakStressIdx = questions.reduce((max, q, idx) => 
    q.stressLevel > (questions[max]?.stressLevel || 0) ? idx : max, 0
  );

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="rounded-2xl bg-white p-8 shadow-lg dark:bg-[#13161f] dark:border-2 dark:border-[#1f3d89]/20">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">GSR Signal (Real-time Timeline)</h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#1f3d89]"></span>
            <span className="text-sm font-bold text-slate-500">Stress Level</span>
          </div>
          {questions.length > 0 && questions[peakStressIdx]?.stressLevel > 0 && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 dark:bg-red-900/20">
              <span className="material-symbols-outlined text-red-500 text-lg">warning</span>
              <span className="text-sm font-bold text-red-700 dark:text-red-400">
                Peak at Question {peakStressIdx + 1}: {questions[peakStressIdx].stressLevel}%
              </span>
            </div>
          )}
        </div>
      </div>
      
      <div className="h-[350px] w-full relative">
        <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 800 300">
          <defs>
            <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#1f3d89" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#1f3d89" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Grid Lines */}
          <line className="text-slate-100 dark:text-slate-800" stroke="currentColor" strokeDasharray="4" x1="0" x2="800" y1="50" y2="50" />
          <line className="text-slate-100 dark:text-slate-800" stroke="currentColor" strokeDasharray="4" x1="0" x2="800" y1="150" y2="150" />
          <line className="text-slate-100 dark:text-slate-800" stroke="currentColor" strokeDasharray="4" x1="0" x2="800" y1="250" y2="250" />
          
          {/* Y-axis labels */}
          <text x="10" y="55" className="text-xs fill-slate-400">High</text>
          <text x="10" y="155" className="text-xs fill-slate-400">Med</text>
          <text x="10" y="255" className="text-xs fill-slate-400">Low</text>
          
          {/* Area Path */}
          <path d={areaPath} fill="url(#chartGradient)" />
          
          {/* Line Path */}
          <path d={linePath} fill="none" stroke="#1f3d89" strokeWidth="3" />
          
          {/* Question markers */}
          {points.map((point, index) => {
            const question = questions[index];
            const isPeak = index === peakStressIdx && question.stressLevel > 0;
            const isCurrent = index === currentQuestion;
            
            return (
              <g key={index}>
                {/* Vertical line for each question */}
                <line
                  x1={point.x}
                  y1="0"
                  x2={point.x}
                  y2="300"
                  stroke={isCurrent ? '#1f3d89' : '#cbd5e1'}
                  strokeWidth={isCurrent ? '2' : '1'}
                  strokeDasharray="2"
                  opacity="0.3"
                />
                
                {/* Data point circle */}
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={isPeak ? '8' : isCurrent ? '6' : '4'}
                  fill={isPeak ? '#ef4444' : isCurrent ? '#1f3d89' : '#ffffff'}
                  stroke={isPeak ? '#dc2626' : isCurrent ? '#1f3d89' : '#1f3d89'}
                  strokeWidth="2"
                  className="cursor-pointer hover:r-8 transition-all"
                />
                
                {/* Peak marker */}
                {isPeak && (
                  <>
                    <circle cx={point.x} cy={point.y} r="12" fill="none" stroke="#ef4444" strokeWidth="2" opacity="0.3">
                      <animate attributeName="r" from="12" to="20" dur="1.5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.3" to="0" dur="1.5s" repeatCount="indefinite" />
                    </circle>
                    <text
                      x={point.x}
                      y={point.y - 20}
                      textAnchor="middle"
                      className="text-xs font-bold fill-red-500"
                    >
                      ⚠️ Peak
                    </text>
                  </>
                )}
                
                {/* Current question marker */}
                {isCurrent && !isPeak && (
                  <text
                    x={point.x}
                    y={point.y - 15}
                    textAnchor="middle"
                    className="text-xs font-bold fill-[#1f3d89]"
                  >
                    Current
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        
        {/* X-axis labels - Show each question number */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between px-12 pt-4 text-xs font-bold text-slate-400">
          {questions.length > 0 ? (
            questions.map((_, i) => (
              <span key={i} className={i === currentQuestion ? 'text-[#1f3d89]' : ''}>
                Q{i + 1}
              </span>
            ))
          ) : (
            <>
              <span>Q1</span>
              <span>Q1</span>
              <span>Q1</span>
              <span>Q1</span>
              <span>Q1</span>
              <span>Q1</span>
            </>
          )}
        </div>
      </div>

      {questions.length > 0 && (
        <>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="px-6 py-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-sm font-bold text-slate-500 mb-2">Avg Stress</p>
              <p className="text-3xl font-black text-slate-900 dark:text-slate-100">
                {Math.round(questions.reduce((sum, q) => sum + q.stressLevel, 0) / questions.length)}%
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-red-50 dark:bg-red-900/20">
              <p className="text-sm font-bold text-slate-500 mb-2">Peak Stress</p>
              <p className="text-3xl font-black text-red-600 dark:text-red-400">
                {Math.max(...questions.map(q => q.stressLevel))}%
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-blue-50 dark:bg-blue-900/20">
              <p className="text-sm font-bold text-slate-500 mb-2">Total Time</p>
              <p className="text-3xl font-black text-blue-600 dark:text-blue-400">
                {Math.floor(questions.reduce((sum, q) => sum + q.timeSpent, 0) / 60)}m
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-green-50 dark:bg-green-900/20">
              <p className="text-sm font-bold text-slate-500 mb-2">Questions</p>
              <p className="text-3xl font-black text-green-600 dark:text-green-400">
                {questions.filter(q => q.status === 'attempted').length}/{questions.length}
              </p>
            </div>
          </div>

          {/* Detailed Question-wise Data Table */}
          <div className="mt-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">Question-wise Performance Analysis</h3>
            <div className="overflow-x-auto rounded-xl border-2 border-slate-200 dark:border-slate-700">
              <table className="w-full">
                <thead className="bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-slate-100">Question #</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-slate-100">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-slate-100">Stress Level</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-slate-100">Time Spent</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-slate-100">Stress Indicator</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  {questions.map((q, index) => {
                    const isPeak = index === peakStressIdx && q.stressLevel > 0;
                    const stressColor = q.stressLevel >= 70 ? 'text-red-600 dark:text-red-400' : 
                                       q.stressLevel >= 40 ? 'text-amber-600 dark:text-amber-400' : 
                                       'text-green-600 dark:text-green-400';
                    const stressBg = q.stressLevel >= 70 ? 'bg-red-100 dark:bg-red-900/20' : 
                                    q.stressLevel >= 40 ? 'bg-amber-100 dark:bg-amber-900/20' : 
                                    'bg-green-100 dark:bg-green-900/20';
                    
                    return (
                      <tr key={index} className={`${isPeak ? 'bg-red-50 dark:bg-red-900/10' : 'bg-white dark:bg-[#13161f]'} hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors`}>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className="text-base font-bold text-slate-900 dark:text-slate-100">Question {index + 1}</span>
                            {isPeak && (
                              <span className="material-symbols-outlined text-red-500 text-lg animate-pulse">warning</span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                            q.status === 'attempted' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' :
                            q.status === 'unanswered' ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400' :
                            q.status === 'next' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400' :
                            'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                          }`}>
                            <span className="material-symbols-outlined text-sm">
                              {q.status === 'attempted' ? 'check_circle' :
                               q.status === 'unanswered' ? 'cancel' :
                               q.status === 'next' ? 'bookmark' :
                               'radio_button_unchecked'}
                            </span>
                            {q.status === 'attempted' ? 'Attempted' :
                             q.status === 'unanswered' ? 'Unanswered' :
                             q.status === 'next' ? 'Marked' :
                             'Not Started'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-2xl font-black ${stressColor}`}>
                            {q.stressLevel}%
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-base font-mono font-bold text-slate-900 dark:text-slate-100">
                            {formatTime(q.timeSpent)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className={`flex items-center gap-2 ${stressBg} px-3 py-2 rounded-lg w-fit`}>
                            {/* Stress level bar */}
                            <div className="flex gap-1 items-end h-6">
                              {[...Array(5)].map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-1.5 rounded-t ${
                                    i < Math.ceil(q.stressLevel / 20) ? stressColor.replace('text-', 'bg-') : 'bg-slate-200 dark:bg-slate-700'
                                  }`}
                                  style={{ height: `${(i + 1) * 20}%` }}
                                />
                              ))}
                            </div>
                            <span className={`text-xs font-bold ${stressColor}`}>
                              {q.stressLevel >= 70 ? 'Critical' : q.stressLevel >= 40 ? 'Elevated' : 'Normal'}
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
