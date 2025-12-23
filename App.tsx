import React, { useState, useEffect } from 'react';
import { Grade, MathTopic, UserState } from './types';
import { GRADES, GRADE_TOPICS, LEVEL_THRESHOLDS } from './constants';
import GamificationBar from './components/GamificationBar';
import ProblemView from './components/ProblemView';
import Icons from './components/Icons';

const App: React.FC = () => {
  const [userState, setUserState] = useState<UserState>(() => {
    const saved = localStorage.getItem('sparkle-user');
    // Default settings added
    return saved ? { settings: { kanjiMode: 'standard' }, ...JSON.parse(saved) } : { xp: 0, level: 1, gradeId: null, streak: 0, settings: { kanjiMode: 'standard' } };
  });

  const [selectedTopic, setSelectedTopic] = useState<MathTopic | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('sparkle-user', JSON.stringify(userState));
  }, [userState]);

  const handleGradeSelect = (gradeId: string) => {
    setUserState(prev => ({ ...prev, gradeId }));
    setSelectedTopic(null);
  };

  const handleTopicSelect = (topic: MathTopic) => {
    setSelectedTopic(topic);
  };

  const handleCorrectAnswer = () => {
    setUserState(prev => {
      const newXp = prev.xp + 20; 
      const newLevel = Math.floor(newXp / LEVEL_THRESHOLDS) + 1;
      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        streak: prev.streak + 1
      };
    });
  };

  const handleHome = () => {
    setSelectedTopic(null);
    setUserState(prev => ({ ...prev, gradeId: null })); 
  };

  const handleBackToTopics = () => {
      setSelectedTopic(null);
  }

  const toggleKanjiMode = () => {
    setUserState(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        kanjiMode: prev.settings.kanjiMode === 'standard' ? 'hiragana' : 'standard'
      }
    }));
  };

  // --- Settings Modal ---
  const SettingsModal = () => {
    if (!isSettingsOpen) return null;
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
        <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl">
          <h2 className="text-2xl font-rounded font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Icons name="settings" className="w-8 h-8 text-gray-700" />
            <span>設定 (せってい)</span>
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div>
                <h3 className="font-bold text-gray-700">かんじ モード</h3>
                <p className="text-xs text-gray-500 mt-1">もんだいの かんじ を ひらがな にします</p>
              </div>
              <button 
                onClick={toggleKanjiMode}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none ${userState.settings.kanjiMode === 'hiragana' ? 'bg-indigo-500' : 'bg-gray-300'}`}
              >
                <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${userState.settings.kanjiMode === 'hiragana' ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>
            
            <div className="text-right text-sm text-gray-500">
               {userState.settings.kanjiMode === 'hiragana' ? 'ひらがな モード' : 'ふつう (学年どおり)'}
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button 
              onClick={() => setIsSettingsOpen(false)}
              className="px-6 py-3 bg-gray-800 text-white font-bold rounded-xl hover:bg-gray-700 transition-colors flex items-center gap-2"
            >
              <Icons name="close" className="w-5 h-5" />
              <span>とじる</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // --- Hero / Grade Selection Screen ---
  if (!userState.gradeId) {
    const categories = [
        { key: 'elementary', label: '小学生', color: 'bg-orange-50 text-orange-600', icon: 'elementary' },
        { key: 'junior_high', label: '中学生', color: 'bg-blue-50 text-blue-600', icon: 'junior' },
        { key: 'high_school', label: '高校生', color: 'bg-green-50 text-green-600', icon: 'high' },
    ];

    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <SettingsModal />
        
        {/* Simple Header */}
        <header className="py-6 px-8 bg-white border-b border-gray-100 flex justify-between items-center sticky top-0 z-10">
            <div className="flex items-center gap-2">
                <Icons name="sparkle" className="w-8 h-8 text-indigo-500" />
                <span className="font-rounded font-bold text-xl text-gray-800">Sparkle</span>
            </div>
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            >
               <Icons name="settings" className="w-6 h-6" />
            </button>
        </header>

        <main className="flex-1 max-w-6xl mx-auto w-full p-6 md:p-12">
            <div className="text-center mb-16 mt-8">
                <h1 className="font-rounded text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                    「わからない」を<br className="md:hidden" />「できる」に変える。
                </h1>
                <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                    AIがあなたの専属コーチ。<br/>
                    一人ひとりのペースに合わせて、楽しく学べる学習プラットフォーム。
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {categories.map((cat) => (
                    <div key={cat.key} className="flex flex-col gap-4">
                        <div className={`flex items-center gap-3 p-4 rounded-xl ${cat.color} bg-opacity-50`}>
                            <Icons name={cat.icon} className="w-8 h-8" />
                            <h2 className="font-bold text-lg">{cat.label}</h2>
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                            {GRADES.filter(g => g.category === cat.key).map(grade => (
                                <button
                                    key={grade.id}
                                    onClick={() => handleGradeSelect(grade.id)}
                                    className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all text-left group"
                                >
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold text-gray-700 group-hover:text-indigo-600 transition-colors">
                                            {grade.name}
                                        </span>
                                        <Icons name="arrow-right" className="w-5 h-5 text-gray-300 group-hover:text-indigo-400" />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </main>
        
        <footer className="py-8 text-center text-gray-400 text-sm">
            © 2024 Sparkle Learning
        </footer>
      </div>
    );
  }

  // --- Topic Selection Screen ---
  if (!selectedTopic) {
    const topics = GRADE_TOPICS[userState.gradeId] || [];
    const currentGrade = GRADES.find(g => g.id === userState.gradeId);

    return (
      <div className="min-h-screen bg-gray-50">
        <SettingsModal />
        <GamificationBar 
          level={userState.level} 
          xp={userState.xp} 
          gradeId={userState.gradeId} 
          onHome={handleHome} 
          onSettings={() => setIsSettingsOpen(true)}
        />
        
        <main className="max-w-6xl mx-auto px-6 pt-24 pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
                <span className="text-indigo-600 font-bold tracking-wider text-xs uppercase mb-2 block">Current Course</span>
                <h2 className="text-3xl font-rounded font-bold text-gray-900">
                {currentGrade?.name} <span className="text-gray-400 mx-2">/</span> 数学
                </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map(topic => (
              <button
                key={topic.id}
                onClick={() => handleTopicSelect(topic)}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 transform hover:-translate-y-1 group text-left h-full flex flex-col"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 ${topic.color}`}>
                  <Icons name={topic.iconKey} className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                    {topic.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
                    {topic.description}
                </p>
                <div className="flex items-center text-indigo-500 font-bold text-sm mt-auto opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0">
                    Start Learning <Icons name="arrow-right" className="ml-1 w-4 h-4" />
                </div>
              </button>
            ))}
            
            {topics.length === 0 && (
                <div className="col-span-full py-12 text-center text-gray-500">
                    準備中のコースです
                </div>
            )}
          </div>
        </main>
      </div>
    );
  }

  // --- Problem View ---
  return (
    <div className="min-h-screen bg-gray-50">
      <SettingsModal />
      <GamificationBar 
        level={userState.level} 
        xp={userState.xp} 
        gradeId={userState.gradeId} 
        onHome={handleHome} 
        onSettings={() => setIsSettingsOpen(true)}
      />
      
      <main className="pt-24 pb-12">
        <div className="max-w-3xl mx-auto px-4 mb-4 flex justify-between items-center">
            <button 
                onClick={handleBackToTopics}
                className="text-gray-400 hover:text-gray-600 text-sm font-bold flex items-center gap-1 transition-colors"
            >
                <Icons name="back" className="w-4 h-4 mr-1" /> 単元一覧に戻る
            </button>
        </div>
        <ProblemView
            gradeId={userState.gradeId}
            topic={selectedTopic}
            onCorrect={handleCorrectAnswer}
            onNext={() => {}}
            settings={userState.settings}
        />
      </main>
    </div>
  );
};

export default App;