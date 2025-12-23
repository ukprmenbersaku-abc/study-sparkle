import React from 'react';
import { LEVEL_THRESHOLDS, GRADES } from '../constants';
import Icons from './Icons';

interface GamificationBarProps {
  level: number;
  xp: number;
  gradeId: string | null;
  onHome: () => void;
  onSettings: () => void;
}

const GamificationBar: React.FC<GamificationBarProps> = ({ level, xp, gradeId, onHome, onSettings }) => {
  const progress = (xp % LEVEL_THRESHOLDS) / LEVEL_THRESHOLDS * 100;
  const grade = GRADES.find(g => g.id === gradeId);

  return (
    <div className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        
        <div className="flex items-center gap-4 cursor-pointer" onClick={onHome}>
          <div className="flex items-center gap-2">
            <Icons name="sparkle" className="w-6 h-6 text-indigo-500" />
            <span className="font-rounded font-bold text-xl text-gray-800 tracking-tight">Sparkle</span>
          </div>
        </div>

        <div className="flex-1 max-w-xl mx-4 sm:mx-8 flex items-center gap-4">
           <div className="flex flex-col items-end">
             <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Level</span>
             <span className="font-black text-xl text-gray-800 leading-none">{level}</span>
           </div>
           
           <div className="flex-1">
             <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
               <div 
                 className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 transition-all duration-500"
                 style={{ width: `${progress}%` }}
               ></div>
             </div>
           </div>
           
           <div className="text-xs font-bold text-gray-400 w-12 text-right">
             {Math.floor(xp % LEVEL_THRESHOLDS)} XP
           </div>
        </div>

        <div className="flex items-center gap-2">
          {grade && (
            <span className={`hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-600`}>
              {grade.shortName}
            </span>
          )}
          <button 
            onClick={onSettings} 
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
            aria-label="設定"
          >
             <Icons name="settings" className="w-6 h-6" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default GamificationBar;