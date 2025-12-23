import React, { useState, useEffect } from 'react';
import { GeneratedProblem, MathTopic, UserSettings } from '../types';
import { generateMathProblem } from '../services/geminiService';
import Icons from './Icons';

interface ProblemViewProps {
  gradeId: string;
  topic: MathTopic;
  onCorrect: () => void;
  onNext: () => void;
  settings: UserSettings;
}

const HanamaruSVG = () => (
  <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto animate-draw-flower">
    {/* Spiral (Uzumaki) - Improved to look like "no" character */}
    <path 
      d="M100,105 
         c0,0 5,-10 15,-10 
         c15,0 20,20 10,35 
         c-10,15 -35,15 -50,0 
         c-15,-15 -15,-45 5,-65 
         c20,-20 55,-20 80,0 
         c15,12 20,35 20,35" 
      fill="none" 
      stroke="#ef4444" 
      strokeWidth="8" 
      strokeLinecap="round"
      className="spiral"
    />
    
    {/* Flower Outline - Cute 5 petals, smooth curves */}
    <path 
      d="M100,25 
         C130,20 160,50 155,85 
         C170,125 130,165 100,160 
         C70,165 30,125 45,85 
         C40,50 70,20 100,25 
         Z" 
      fill="none" 
      stroke="#ef4444" 
      strokeWidth="8" 
      strokeLinecap="round"
      strokeLinejoin="round"
      className="petals"
    />
    <style>{`
      .animate-draw-flower .spiral {
        stroke-dasharray: 400;
        stroke-dashoffset: 400;
        animation: drawSpiral 0.7s ease-out 0.1s forwards;
      }
      .animate-draw-flower .petals {
        stroke-dasharray: 1000;
        stroke-dashoffset: 1000;
        animation: drawPetals 0.9s ease-out forwards;
      }
      @keyframes drawSpiral {
        to { stroke-dashoffset: 0; }
      }
      @keyframes drawPetals {
        to { stroke-dashoffset: 0; }
      }
    `}</style>
  </svg>
);

// Helper to normalize full-width numbers to half-width
const normalizeInput = (str: string): string => {
  return str.replace(/[０-９]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 0xFEE0));
};

const ProblemView: React.FC<ProblemViewProps> = ({ gradeId, topic, onCorrect, settings }) => {
  const [problem, setProblem] = useState<GeneratedProblem | null>(null);
  const [loading, setLoading] = useState(true);
  const [userAnswer, setUserAnswer] = useState('');
  const [status, setStatus] = useState<'thinking' | 'correct' | 'wrong'>('thinking');
  const [showHint, setShowHint] = useState(false);

  const loadProblem = async () => {
    setLoading(true);
    setStatus('thinking');
    setUserAnswer('');
    setShowHint(false);
    const newProblem = await generateMathProblem(gradeId, topic, settings);
    setProblem(newProblem);
    setLoading(false);
  };

  useEffect(() => {
    loadProblem();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gradeId, topic, settings]); // Reload if settings change

  const handleSubmit = () => {
    if (!problem) return;
    
    // Normalize user answer (full-width -> half-width) and trim
    const normalizedUser = normalizeInput(userAnswer).trim().toLowerCase();
    const normalizedCorrect = normalizeInput(problem.correctAnswer).trim().toLowerCase();

    if (normalizedUser === normalizedCorrect) {
      setStatus('correct');
      onCorrect();
    } else {
      setStatus('wrong');
    }
  };

  const handleRetry = () => {
      setStatus('thinking');
      // Keep user answer
  };

  const handleShowHintFromModal = () => {
      setShowHint(true);
      setStatus('thinking'); // Go back to thinking mode to show hint inline
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-indigo-600 border-t-transparent mb-4"></div>
        <p className="text-gray-500 font-medium animate-pulse">もんだい を つくっています...</p>
      </div>
    );
  }

  if (!problem) return <div className="text-center p-8 text-gray-500">エラーが発生しました。</div>;

  return (
    <div className="max-w-3xl mx-auto w-full px-4 animate-fade-in pb-20 relative">
      
      {/* Header Badge */}
      <div className="flex justify-center mb-8">
        <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border ${topic.color.replace('bg-', 'bg-opacity-20 ')}`}>
          <Icons name={topic.iconKey} className="w-5 h-5" />
          <span>{topic.name}</span>
        </span>
      </div>

      {/* Problem Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-6 relative">
        <div className="p-8 md:p-12">
          <h2 className="text-xl md:text-3xl font-bold text-gray-800 leading-relaxed text-center whitespace-pre-wrap">
            {problem.question}
          </h2>
        </div>
      </div>

      {/* Input Area */}
      <div className="max-w-xl mx-auto mb-12">
        {problem.type === 'multiple-choice' && problem.options ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {problem.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => setUserAnswer(option)}
                disabled={status === 'correct'}
                className={`p-4 rounded-xl text-left font-medium border-2 transition-all duration-200
                  ${userAnswer === option 
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-md transform -translate-y-0.5' 
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                  }
                `}
              >
                <div className="flex items-center">
                  <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs mr-3 ${userAnswer === option ? 'border-indigo-500 text-indigo-500' : 'border-gray-300 text-gray-400'}`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {option}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="relative">
            <input
              type="text"
              inputMode="decimal"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              disabled={status === 'correct'}
              placeholder="こたえ を いれてね"
              className="w-full text-2xl p-5 text-center bg-white border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all font-bold text-gray-700 shadow-sm"
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            />
          </div>
        )}
      </div>

      {/* Actions */}
      {status !== 'correct' && (
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setShowHint(!showHint)}
            className="px-6 py-3 rounded-xl text-gray-500 font-bold hover:bg-gray-100 transition-colors flex items-center gap-2"
          >
            <Icons name="bulb" className="w-5 h-5 text-yellow-500" />
            <span>ヒント</span>
          </button>
          <button
            onClick={handleSubmit}
            className="px-10 py-3 bg-gray-900 hover:bg-gray-800 text-white font-bold rounded-xl shadow-lg shadow-gray-900/20 transform transition-all active:scale-95 hover:-translate-y-0.5"
          >
            かいとう する
          </button>
        </div>
      )}

      {/* Inline Feedback Section (Hint) */}
      {showHint && status !== 'correct' && (
        <div className="mt-8 mx-auto max-w-xl bg-yellow-50 p-6 rounded-xl border border-yellow-100 text-yellow-800 animate-fade-in flex gap-3">
          <Icons name="hint" className="w-6 h-6 flex-shrink-0" />
          <p className="font-medium">{problem.hint}</p>
        </div>
      )}

      {/* WRONG ANSWER MODAL (No Blur, Absolute Overlay) */}
      {status === 'wrong' && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 pointer-events-none">
          <div className="absolute inset-0 z-40 pointer-events-auto" onClick={handleRetry}></div>
          
          <div className="bg-white border-4 border-gray-200 rounded-3xl p-8 max-w-sm w-full shadow-2xl transform scale-100 animate-bounce-short z-50 pointer-events-auto relative">
             <div className="text-center">
                 <div className="mb-4 flex justify-center">
                    <Icons name="sad-face" className="w-20 h-20 text-indigo-300" />
                 </div>
                 <h3 className="text-2xl font-black text-gray-700 mb-2">おしい！</h3>
                 <p className="text-gray-500 font-bold mb-6">もうすこしだよ！</p>
                 
                 <div className="flex flex-col gap-3">
                     <button 
                        onClick={handleShowHintFromModal}
                        className="w-full py-3 bg-yellow-100 text-yellow-700 font-bold rounded-xl hover:bg-yellow-200 transition-colors flex items-center justify-center gap-2"
                     >
                         <Icons name="bulb" className="w-5 h-5" /> ヒントをみる
                     </button>
                     <button 
                        onClick={handleRetry}
                        className="w-full py-3 bg-gray-800 text-white font-bold rounded-xl hover:bg-gray-700 transition-colors"
                     >
                         もういちど
                     </button>
                 </div>
             </div>
          </div>
        </div>
      )}

      {/* CORRECT ANSWER MODAL */}
      {status === 'correct' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl transform scale-100 animate-pop-in">
            <div className="text-center mb-6">
              <HanamaruSVG />
              <h3 className="text-3xl font-black text-red-500 mb-2 mt-4">たいへんよくできました！</h3>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-5 mb-8 text-gray-700 leading-relaxed text-sm">
              <span className="font-bold block mb-2 text-gray-900">解説</span>
              {problem.explanation}
            </div>

            <button
              onClick={loadProblem}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
            >
              つぎの もんだいへ
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProblemView;