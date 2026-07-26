import React, { useState } from 'react';
import { 
  Sparkles, 
  BookOpen, 
  GraduationCap, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  HelpCircle, 
  Code2, 
  Award,
  Layers,
  ChevronRight,
  Send,
  Loader2
} from 'lucide-react';
import { MCQItem, QuizResponse, UniversityPreset } from './types';
import { CodeViewer } from './components/CodeViewer';

const PRESETS: UniversityPreset[] = [
  { id: '1', university: 'FAST-NUCES', badge: 'CS / SE', subject: 'Data Structures & Algorithms', difficulty: 'Hard' },
  { id: '2', university: 'NUST', badge: 'Engineering', subject: 'Multivariable Calculus & Differential Equations', difficulty: 'Medium' },
  { id: '3', university: 'LUMS', badge: 'Business & Econ', subject: 'Microeconomics & Game Theory', difficulty: 'Medium' },
  { id: '4', university: 'Punjab Univ (PU)', badge: 'General', subject: 'Pakistan Affairs & Ideology', difficulty: 'Easy' },
  { id: '5', university: 'UET Lahore', badge: 'Electrical Eng', subject: 'Signals and Systems', difficulty: 'Hard' },
  { id: '6', university: 'FPS / CSS', badge: 'Competitive', subject: 'Current Affairs & International Relations', difficulty: 'Medium' },
  { id: '7', university: 'UHS / MBBS', badge: 'Medical', subject: 'Human Physiology & Anatomy', difficulty: 'Medium' }
];

export default function App() {
  const [topic, setTopic] = useState<string>('Operating Systems');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [numQuestions, setNumQuestions] = useState<number>(5);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [quizData, setQuizData] = useState<MCQItem[] | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const [activeView, setActiveView] = useState<'quiz' | 'code'>('quiz');

  const handleGenerateQuiz = async (selectedTopic?: string, selectedDiff?: 'Easy' | 'Medium' | 'Hard') => {
    const targetTopic = selectedTopic || topic;
    const targetDiff = selectedDiff || difficulty;

    if (!targetTopic.trim()) {
      setError('Please enter a topic name');
      return;
    }

    setIsLoading(true);
    setError(null);
    setQuizData(null);
    setUserAnswers({});
    setIsSubmitted(false);

    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: targetTopic,
          difficulty: targetDiff,
          numQuestions
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate quiz');
      }

      setQuizData(data.quiz);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred while connecting to Gemini AI.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectOption = (qIdx: number, option: string) => {
    if (isSubmitted) return;
    setUserAnswers(prev => ({ ...prev, [qIdx]: option }));
  };

  const handleSubmitQuiz = () => {
    if (!quizData) return;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setQuizData(null);
    setUserAnswers({});
    setIsSubmitted(false);
    setError(null);
  };

  // Calculate score
  const calculateScore = () => {
    if (!quizData) return { score: 0, total: 0, percentage: 0 };
    let correct = 0;
    quizData.forEach((q, idx) => {
      if (userAnswers[idx] === q.answer) {
        correct++;
      }
    });
    const total = quizData.length;
    const percentage = Math.round((correct / total) * 100);
    return { score: correct, total, percentage };
  };

  const { score, total, percentage } = calculateScore();

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-slate-800 font-sans flex flex-col select-none">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-4 sm:px-8 bg-white border-b border-slate-200 shrink-0 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-[#006633] rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-xs">
            🇵🇰
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
              QuizGen <span className="text-[#006633]">AI</span> Pakistan
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <span className="hidden sm:inline-flex text-xs font-medium px-2.5 py-1 bg-green-100 text-[#006633] rounded-full border border-green-200">
            Gemini 3.6 Connected
          </span>

          {/* View Toggle */}
          <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-medium">
            <button
              id="btn-view-quiz"
              onClick={() => setActiveView('quiz')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
                activeView === 'quiz'
                  ? 'bg-[#006633] text-white shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Quiz App</span>
            </button>
            <button
              id="btn-view-code"
              onClick={() => setActiveView('code')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
                activeView === 'code'
                  ? 'bg-[#006633] text-white shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Code Files (6)</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-8">
        {activeView === 'code' ? (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-[#006633]" />
                  Generated Codebase Files & Vercel Config
                </h2>
                <span className="text-xs font-mono bg-green-100 text-[#006633] px-2.5 py-1 rounded-md font-semibold border border-green-200">
                  6 Complete Files
                </span>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                Below are the complete, zero-Streamlit files generated for <strong>QuizGen AI Pakistan</strong> including{' '}
                <code className="text-[#006633] bg-green-50 px-1 py-0.5 rounded font-mono">static/index.html</code> (Pure HTML5/Tailwind UI),{' '}
                <code className="text-[#006633] bg-green-50 px-1 py-0.5 rounded font-mono">api/index.py</code> (FastAPI Serverless),{' '}
                <code className="text-[#006633] bg-green-50 px-1 py-0.5 rounded font-mono">main.py</code> (Local Server),{' '}
                <code className="text-[#006633] bg-green-50 px-1 py-0.5 rounded font-mono">requirements.txt</code>,{' '}
                <code className="text-[#006633] bg-green-50 px-1 py-0.5 rounded font-mono">vercel.json</code>, and{' '}
                <code className="text-[#006633] bg-green-50 px-1 py-0.5 rounded font-mono">README.md</code>. You can inspect, copy, or download any file directly.
              </p>
              <CodeViewer />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* University Preset Quick Selector */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#006633]" />
                  Pakistani University Topic Presets
                </h2>
                <span className="text-xs text-slate-400">Click to auto-fill topic & level</span>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    id={`preset-${p.id}`}
                    onClick={() => {
                      setTopic(p.subject);
                      setDifficulty(p.difficulty);
                      handleGenerateQuiz(p.subject, p.difficulty);
                    }}
                    className="flex-shrink-0 flex items-center gap-2 bg-slate-50 hover:bg-green-50 border border-slate-200 hover:border-[#006633] px-3 py-2 rounded-lg text-left transition-all group"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-green-100 text-[#006633] px-1.5 py-0.5 rounded">
                      {p.university}
                    </span>
                    <span className="text-xs font-medium text-slate-700 group-hover:text-[#006633]">
                      {p.subject}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Quiz Configuration Form */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#006633]" />
                Configure MCQ Generator
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-6">
                {/* Subject / Topic Input */}
                <div className="md:col-span-6">
                  <label htmlFor="input-topic" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Subject / Topic
                  </label>
                  <input
                    id="input-topic"
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g. Pakistan Studies, Operating Systems, Organic Chemistry"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-md focus:ring-2 focus:ring-[#006633] outline-none text-sm font-medium transition-all"
                  />
                </div>

                {/* Difficulty Select */}
                <div className="md:col-span-3">
                  <label htmlFor="select-difficulty" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Difficulty Level
                  </label>
                  <select
                    id="select-difficulty"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-md focus:ring-2 focus:ring-[#006633] outline-none text-sm font-medium transition-all"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                {/* Number of Questions */}
                <div className="md:col-span-3">
                  <label htmlFor="input-num-questions" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Number of Questions
                  </label>
                  <input
                    id="input-num-questions"
                    type="number"
                    min={1}
                    max={20}
                    value={numQuestions}
                    onChange={(e) => setNumQuestions(Math.max(1, Math.min(20, parseInt(e.target.value) || 5)))}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-md text-sm font-medium focus:ring-2 focus:ring-[#006633] outline-none transition-all"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                id="btn-generate-quiz"
                onClick={() => handleGenerateQuiz()}
                disabled={isLoading}
                className="w-full py-3 bg-[#006633] hover:bg-[#004d26] disabled:bg-slate-300 text-white font-bold rounded-md shadow-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Generating Quiz with Gemini AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-white" />
                    <span>Generate Quiz</span>
                  </>
                )}
              </button>

              {error && (
                <div className="mt-4 p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Generation Error: </span>
                    {error}
                  </div>
                </div>
              )}
            </div>

            {/* Quiz Display Area */}
            {quizData && quizData.length > 0 && (
              <div className="space-y-6">
                {/* Quiz Header Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <h2 className="text-base font-bold text-slate-800 uppercase tracking-tight flex items-center gap-2">
                    <span>Current Quiz: {topic}</span>
                    <span className="text-xs font-normal text-[#006633] bg-green-100 px-2.5 py-0.5 rounded-full border border-green-200">
                      {difficulty} Level
                    </span>
                  </h2>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-slate-500">
                      {quizData.length} Questions
                    </span>
                    <button
                      id="btn-reset-quiz"
                      onClick={handleReset}
                      className="flex items-center gap-1.5 px-3 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-md text-xs font-semibold transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>New Quiz</span>
                    </button>
                  </div>
                </div>

                {/* Score Summary Box (when submitted) */}
                {isSubmitted && (
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-[#006633] text-white flex items-center justify-center font-bold text-lg">
                          {score}/{total}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">Quiz Results Summary</h4>
                          <p className="text-xs text-slate-500">Auto-graded with concept explanations</p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-2xl font-black text-[#006633]">{percentage}%</span>
                        <div className="text-xs font-semibold text-slate-600">
                          {percentage >= 80 ? '🌟 Excellent' : percentage >= 60 ? '👍 Good Effort' : percentage >= 50 ? '📈 Pass' : '⚠️ Needs Revision'}
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-[#006633] h-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Question List */}
                <div className="space-y-6">
                  {quizData.map((q, qIdx) => {
                    const selectedVal = userAnswers[qIdx];
                    const isCorrect = selectedVal === q.answer;

                    return (
                      <div
                        key={qIdx}
                        className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 sm:p-8 space-y-6"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start space-x-3">
                            <span className="flex shrink-0 items-center justify-center w-6 h-6 rounded-full bg-[#006633] text-white text-[10px] font-bold mt-0.5">
                              {qIdx + 1 < 10 ? `0${qIdx + 1}` : qIdx + 1}
                            </span>
                            <p className="text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                              {q.question}
                            </p>
                          </div>

                          {isSubmitted && (
                            <div className="flex-shrink-0">
                              {isCorrect ? (
                                <span className="flex items-center gap-1 text-xs font-bold text-emerald-800 bg-green-100 px-2.5 py-1 rounded-full border border-green-200">
                                  <CheckCircle2 className="w-4 h-4 text-[#006633]" /> Correct
                                </span>
                              ) : (
                                <span className="flex items-center gap-1 text-xs font-bold text-rose-800 bg-rose-100 px-2.5 py-1 rounded-full border border-rose-200">
                                  <XCircle className="w-4 h-4 text-rose-600" /> Incorrect
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Options List */}
                        <div className="grid grid-cols-1 gap-3 sm:pl-9">
                          {q.options.map((opt, oIdx) => {
                            const isThisSelected = selectedVal === opt;
                            const isThisCorrectAnswer = opt === q.answer;

                            let optionClasses = "w-full text-left p-4 rounded-lg border text-sm font-medium transition-all flex items-center";
                            let indicatorClasses = "w-4 h-4 rounded-full border-2 mr-3 flex-shrink-0 flex items-center justify-center";

                            if (isSubmitted) {
                              if (isThisCorrectAnswer) {
                                optionClasses += " border-2 border-[#006633] bg-green-50 text-slate-900 font-semibold";
                                indicatorClasses += " border-[#006633] bg-[#006633]";
                              } else if (isThisSelected && !isCorrect) {
                                optionClasses += " border-2 border-rose-400 bg-rose-50 text-rose-950 font-medium";
                                indicatorClasses += " border-rose-500 bg-rose-500";
                              } else {
                                optionClasses += " border-slate-200 text-slate-400 opacity-60";
                                indicatorClasses += " border-slate-300";
                              }
                            } else if (isThisSelected) {
                              optionClasses += " border-2 border-[#006633] bg-green-50 text-slate-900 font-semibold";
                              indicatorClasses += " border-[#006633] bg-[#006633]";
                            } else {
                              optionClasses += " border-slate-200 hover:border-[#006633] hover:bg-green-50 text-slate-800";
                              indicatorClasses += " border-slate-300 group-hover:border-[#006633]";
                            }

                            return (
                              <button
                                key={oIdx}
                                id={`option-q${qIdx}-o${oIdx}`}
                                onClick={() => handleSelectOption(qIdx, opt)}
                                disabled={isSubmitted}
                                className={`${optionClasses} group`}
                              >
                                <div className={indicatorClasses}>
                                  {(isThisSelected || (isSubmitted && isThisCorrectAnswer)) && (
                                    <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                                  )}
                                </div>
                                <span className="flex-1">{opt}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Explanation Box */}
                        {isSubmitted && (
                          <div className="mt-4 p-4 bg-green-50 border-l-4 border-[#006633] rounded-r-lg space-y-1">
                            <div className="flex items-center space-x-2 text-[#006633] font-bold text-sm">
                              <HelpCircle className="w-4 h-4" />
                              <span>Correct Answer: {q.answer}</span>
                            </div>
                            <p className="text-xs text-slate-700 leading-relaxed sm:pl-6">
                              {q.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Submit Quiz Action */}
                {!isSubmitted && (
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-medium">
                      Answered {Object.keys(userAnswers).length} of {quizData.length} questions
                    </span>
                    <button
                      id="btn-check-answers"
                      onClick={handleSubmitQuiz}
                      className="px-6 py-2.5 bg-slate-900 text-white font-semibold rounded-md shadow-xs hover:bg-slate-800 transition-colors text-sm cursor-pointer flex items-center gap-2"
                    >
                      <Award className="w-4 h-4" />
                      <span>Check Answers</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="h-12 bg-white border-t border-slate-200 flex items-center justify-between px-4 sm:px-8 text-xs font-medium text-slate-400 mt-auto">
        <div>Designed for Vercel Deployment</div>
        <div className="hidden sm:block">QuizGen AI Pakistan • Powered by Gemini AI</div>
        <div>v1.0.2-Stable</div>
      </footer>
    </div>
  );
}
