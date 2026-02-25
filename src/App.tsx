/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  XCircle, 
  BarChart3, 
  Film, 
  Tv, 
  Gamepad2, 
  Ghost, 
  Star,
  Home,
  ArrowRight
} from 'lucide-react';
import { QUESTIONS, Question } from './data/questions';

// --- Constants ---
const THEMES = [
  { id: 'Films', label: 'Films', icon: Film, color: 'from-blue-500 to-cyan-500' },
  { id: 'Séries', label: 'Séries', icon: Tv, color: 'from-purple-500 to-pink-500' },
  { id: 'Dessins Animés', label: 'Dessins Animés', icon: Gamepad2, color: 'from-orange-500 to-yellow-500' },
  { id: 'Animes', label: 'Animes', icon: Ghost, color: 'from-red-500 to-rose-500' },
];

const BONUS_THEMES = [
  { id: 'Bonus: MCU', label: 'MCU Bonus', icon: Star, color: 'from-emerald-500 to-teal-500' },
  { id: 'Bonus: DCEU', label: 'DCEU Bonus', icon: Star, color: 'from-zinc-500 to-slate-500' },
];

// --- App Component ---
export default function App() {
  const [currentStep, setCurrentStep] = useState<'start' | 'menu' | 'quiz' | 'theme-end' | 'final-results'>('start');
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [themeQuestionIndex, setThemeQuestionIndex] = useState(0);
  const [globalAnswers, setGlobalAnswers] = useState<Record<number, string>>(() => {
    const saved = localStorage.getItem('quiz_answers');
    return saved ? JSON.parse(saved) : {};
  });
  const [completedThemes, setCompletedThemes] = useState<string[]>(() => {
    const saved = localStorage.getItem('quiz_completed_themes');
    return saved ? JSON.parse(saved) : [];
  });
  const [showFeedback, setShowFeedback] = useState(false);

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('quiz_answers', JSON.stringify(globalAnswers));
  }, [globalAnswers]);

  useEffect(() => {
    localStorage.setItem('quiz_completed_themes', JSON.stringify(completedThemes));
  }, [completedThemes]);

  // --- Derived State ---
  const themeQuestions = useMemo(() => {
    if (!selectedTheme) return [];
    return QUESTIONS.filter(q => q.theme === selectedTheme);
  }, [selectedTheme]);

  const currentQuestion = themeQuestions[themeQuestionIndex];

  const totalScore = useMemo(() => {
    return Object.entries(globalAnswers).reduce((acc, [qId, userAns]) => {
      const q = QUESTIONS.find(quest => quest.id === parseInt(qId));
      return q && q.answer === userAns ? acc + 1 : acc;
    }, 0);
  }, [globalAnswers]);

  const allMainThemesCompleted = useMemo(() => {
    return THEMES.every(t => completedThemes.includes(t.id));
  }, [completedThemes]);

  const overallProgress = useMemo(() => {
    const totalQuestions = QUESTIONS.length;
    const answeredCount = Object.keys(globalAnswers).length;
    return (answeredCount / totalQuestions) * 100;
  }, [globalAnswers]);

  // Background color based on overall progress (Green to Red)
  const bgColor = useMemo(() => {
    const ratio = Math.min(overallProgress / 100, 1);
    const r = Math.floor(16 + ratio * (153 - 16)); // From #10b981 (green) to #991b1b (red)
    const g = Math.floor(185 - ratio * (185 - 27));
    const b = Math.floor(129 - ratio * (129 - 27));
    return `rgb(${r}, ${g}, ${b})`;
  }, [overallProgress]);

  // --- Handlers ---
  const handleStart = () => setCurrentStep('menu');

  const selectTheme = (themeId: string) => {
    const questions = QUESTIONS.filter(q => q.theme === themeId);
    // Find the first unanswered question index
    const firstUnansweredIndex = questions.findIndex(q => !globalAnswers[q.id]);
    
    setSelectedTheme(themeId);
    setThemeQuestionIndex(firstUnansweredIndex === -1 ? 0 : firstUnansweredIndex);
    setShowFeedback(false);
    setCurrentStep('quiz');
  };

  const handleAnswer = (option: string) => {
    if (showFeedback) return;
    
    setGlobalAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: option
    }));
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (themeQuestionIndex < themeQuestions.length - 1) {
      setThemeQuestionIndex(i => i + 1);
      setShowFeedback(false);
    } else {
      // Theme finished
      if (!completedThemes.includes(selectedTheme!)) {
        setCompletedThemes(prev => [...prev, selectedTheme!]);
      }
      setCurrentStep('theme-end');
    }
  };

  const handleBack = () => {
    if (themeQuestionIndex > 0) {
      setThemeQuestionIndex(i => i - 1);
      setShowFeedback(false);
    } else {
      setCurrentStep('menu');
    }
  };

  const goToNextTheme = () => {
    const allThemes = [...THEMES, ...BONUS_THEMES];
    const currentIndex = allThemes.findIndex(t => t.id === selectedTheme);
    const nextTheme = allThemes[currentIndex + 1];
    
    if (nextTheme) {
      selectTheme(nextTheme.id);
    } else {
      setCurrentStep('final-results');
    }
  };

  const restartAll = () => {
    localStorage.removeItem('quiz_answers');
    localStorage.removeItem('quiz_completed_themes');
    setGlobalAnswers({});
    setCompletedThemes([]);
    setCurrentStep('start');
    setSelectedTheme(null);
    setThemeQuestionIndex(0);
    setShowFeedback(false);
  };

  const goToHome = () => {
    setCurrentStep('menu');
    setSelectedTheme(null);
  };

  const getRank = (score: number) => {
    if (score < 30) return { title: "Débutant", color: "text-blue-400" };
    if (score < 60) return { title: "Intermédiaire", color: "text-yellow-400" };
    if (score < 75) return { title: "Expert", color: "text-orange-400" };
    return { title: "Légende du Quiz", color: "text-red-500" };
  };

  const rank = getRank(totalScore);

  return (
    <div 
      className="min-h-screen text-white font-sans transition-colors duration-1000 flex flex-col overflow-x-hidden"
      style={{ backgroundColor: (currentStep === 'quiz' || currentStep === 'theme-end') ? bgColor : '#0a0a0a' }}
    >
      {/* Home Button (Permanent when not on start screen) */}
      {currentStep !== 'start' && (
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={goToHome}
          className="fixed top-6 left-6 z-[60] p-3 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 hover:bg-white hover:text-black transition-all shadow-xl group"
        >
          <Home size={24} className="group-hover:scale-110 transition-transform" />
        </motion.button>
      )}

      {/* Global Progress Bar */}
      {(currentStep === 'quiz' || currentStep === 'theme-end' || currentStep === 'menu') && (
        <div className="fixed top-0 left-0 w-full h-2 bg-black/30 z-50">
          <motion.div 
            className="h-full bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.8)]"
            initial={{ width: 0 }}
            animate={{ width: `${overallProgress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      )}

      <main className="flex-1 flex items-center justify-center p-4 md:p-8 pt-12">
        <AnimatePresence mode="wait">
          {currentStep === 'start' && (
            <motion.div 
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-2xl w-full text-center space-y-12"
            >
              <div className="space-y-4">
                <motion.h1 
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="text-7xl md:text-9xl font-black tracking-tighter uppercase italic leading-none"
                >
                  Quiz de <span className="text-emerald-500 drop-shadow-[0_0_20px_rgba(16,185,129,0.6)]">Malade</span>
                </motion.h1>
                <p className="text-xl md:text-2xl text-zinc-400 font-medium max-w-lg mx-auto">
                  73 questions de culture geek + Bonus MCU/DCEU. Prêt pour l'ascension ?
                </p>
              </div>
              
              <button 
                onClick={handleStart}
                className="group relative px-16 py-6 bg-emerald-500 text-black font-black text-3xl rounded-full hover:scale-105 transition-transform active:scale-95 shadow-[0_0_40px_rgba(16,185,129,0.4)] overflow-hidden"
              >
                <span className="relative z-10">COMMENCER</span>
                <motion.div 
                  className="absolute inset-0 bg-white/20 translate-x-[-100%]"
                  animate={{ translateX: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                />
              </button>
            </motion.div>
          )}

          {currentStep === 'menu' && (
            <motion.div 
              key="menu"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-5xl w-full space-y-12"
            >
              <div className="text-center space-y-2">
                <h2 className="text-4xl md:text-6xl font-black uppercase italic">Choisis ton <span className="text-emerald-500">Thème</span></h2>
                <p className="text-zinc-500 font-bold tracking-widest uppercase text-sm">Progression Globale : {Math.round(overallProgress)}%</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {THEMES.map((theme) => {
                  const isCompleted = completedThemes.includes(theme.id);
                  const Icon = theme.icon;
                  return (
                    <motion.button
                      key={theme.id}
                      whileHover={{ y: -10 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => selectTheme(theme.id)}
                      className={`relative p-8 rounded-3xl border-2 transition-all text-left overflow-hidden group ${
                        isCompleted 
                        ? 'bg-emerald-500/10 border-emerald-500/50' 
                        : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-600'
                      }`}
                    >
                      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${theme.color} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`} />
                      
                      <div className="relative z-10 space-y-4">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${theme.color} flex items-center justify-center shadow-lg`}>
                          <Icon className="text-white" size={24} />
                        </div>
                        <div>
                          <h3 className="text-2xl font-black uppercase italic">{theme.label}</h3>
                          <p className="text-xs font-bold opacity-40 uppercase tracking-widest">
                            {isCompleted ? 'Complété' : 'Disponible'}
                          </p>
                        </div>
                        {isCompleted && (
                          <div className="absolute top-4 right-4">
                            <CheckCircle2 className="text-emerald-500" size={20} />
                          </div>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Bonus Section */}
              <AnimatePresence>
                {allMainThemesCompleted && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6 pt-8 border-t border-white/5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-emerald-500/20" />
                      <span className="text-emerald-500 font-black uppercase italic tracking-widest text-xl">Niveaux Bonus Débloqués</span>
                      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-emerald-500/20" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                      {BONUS_THEMES.map((theme) => {
                        const isCompleted = completedThemes.includes(theme.id);
                        const Icon = theme.icon;
                        return (
                          <motion.button
                            key={theme.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => selectTheme(theme.id)}
                            className={`p-6 rounded-2xl border-2 flex items-center gap-6 transition-all ${
                              isCompleted 
                              ? 'bg-emerald-500/10 border-emerald-500/50' 
                              : 'bg-zinc-900 border-zinc-800 hover:border-emerald-500/30'
                            }`}
                          >
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${theme.color} flex items-center justify-center`}>
                              <Icon className="text-white" size={24} />
                            </div>
                            <div className="text-left">
                              <h3 className="text-xl font-black uppercase italic">{theme.label}</h3>
                              <p className="text-xs font-bold opacity-40 uppercase tracking-widest">Challenge Final</p>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {completedThemes.length > 0 && (
                <div className="flex justify-center pt-8">
                  <button 
                    onClick={() => setCurrentStep('final-results')}
                    className="flex items-center gap-2 text-zinc-500 hover:text-white font-black uppercase italic tracking-widest transition-colors"
                  >
                    Voir mes résultats finaux <ArrowRight size={18} />
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {currentStep === 'quiz' && (
            <motion.div 
              key={`${selectedTheme}-${themeQuestionIndex}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-3xl w-full space-y-8"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={handleBack}
                      className="p-2 rounded-lg bg-black/20 hover:bg-black/40 transition-colors"
                      title="Retour"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <span className="text-xs font-black uppercase tracking-widest opacity-60">{selectedTheme}</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black leading-tight tracking-tight uppercase italic">
                    {currentQuestion.text}
                  </h2>
                </div>
                <div className="text-right">
                  <span className="text-5xl font-black italic opacity-20">{themeQuestionIndex + 1}</span>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Question</p>
                </div>
              </div>

              {currentQuestion.isRebus && (
                <div className="p-12 rounded-[2rem] bg-black/30 backdrop-blur-md border border-white/10 flex justify-center shadow-2xl">
                  <span className="text-7xl md:text-9xl filter drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                    {currentQuestion.text.split('. ')[0]}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = globalAnswers[currentQuestion.id] === option;
                  const isCorrectAnswer = option === currentQuestion.answer;
                  
                  let btnClass = "p-6 rounded-2xl text-left font-black text-lg transition-all border-2 relative overflow-hidden group ";
                  if (!showFeedback) {
                    btnClass += "bg-black/20 border-white/5 hover:border-white/20 hover:bg-black/40";
                  } else {
                    if (isCorrectAnswer) btnClass += "bg-emerald-500/20 border-emerald-500 text-emerald-400";
                    else if (isSelected) btnClass += "bg-red-500/20 border-red-500 text-red-400";
                    else btnClass += "bg-black/10 border-transparent opacity-40";
                  }

                  return (
                    <button
                      key={idx}
                      disabled={showFeedback}
                      onClick={() => handleAnswer(option)}
                      className={btnClass}
                    >
                      <div className="flex items-center gap-4 relative z-10">
                        <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black transition-colors ${
                          showFeedback && isCorrectAnswer ? 'bg-emerald-500 text-black' : 'bg-white/5'
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        {option}
                      </div>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {showFeedback && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-8 rounded-[2.5rem] bg-black/40 backdrop-blur-xl border border-white/10 space-y-6 shadow-2xl"
                  >
                    <div className="flex items-center gap-4">
                      {globalAnswers[currentQuestion.id] === currentQuestion.answer ? (
                        <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                          <CheckCircle2 className="text-black" size={28} />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.4)]">
                          <XCircle className="text-black" size={28} />
                        </div>
                      )}
                      <div>
                        <span className={`text-2xl font-black uppercase italic ${globalAnswers[currentQuestion.id] === currentQuestion.answer ? 'text-emerald-400' : 'text-red-400'}`}>
                          {globalAnswers[currentQuestion.id] === currentQuestion.answer ? 'INCROYABLE !' : 'DOMMAGE...'}
                        </span>
                        <p className="text-xs font-bold uppercase tracking-widest opacity-40">Explication</p>
                      </div>
                    </div>
                    <p className="text-zinc-300 font-medium text-lg leading-relaxed italic">
                      "{currentQuestion.rationale}"
                    </p>
                    <button 
                      onClick={handleNext}
                      className="w-full py-5 bg-white text-black font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-emerald-400 transition-all hover:scale-[1.02] active:scale-95 text-xl uppercase italic"
                    >
                      CONTINUER <ChevronRight size={24} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {currentStep === 'theme-end' && (
            <motion.div 
              key="theme-end"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl w-full text-center space-y-12"
            >
              <div className="space-y-4">
                <div className="w-32 h-32 mx-auto rounded-full bg-emerald-500 flex items-center justify-center shadow-[0_0_50px_rgba(16,185,129,0.4)]">
                  <Trophy className="text-black" size={64} />
                </div>
                <h2 className="text-5xl md:text-7xl font-black uppercase italic">Thème <span className="text-emerald-500">Validé</span></h2>
                <p className="text-xl text-zinc-400 font-medium">Tu as terminé le quiz sur {selectedTheme} !</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <button 
                  onClick={() => setCurrentStep('menu')}
                  className="p-6 rounded-3xl bg-zinc-900 border-2 border-zinc-800 hover:border-white/20 transition-all flex flex-col items-center gap-3 group"
                >
                  <Home className="group-hover:scale-110 transition-transform" size={32} />
                  <span className="font-black uppercase italic tracking-widest">Menu Principal</span>
                </button>
                <button 
                  onClick={goToNextTheme}
                  className="p-6 rounded-3xl bg-white text-black hover:bg-emerald-400 transition-all flex flex-col items-center gap-3 group"
                >
                  <ChevronRight className="group-hover:translate-x-2 transition-transform" size={32} />
                  <span className="font-black uppercase italic tracking-widest">Thème Suivant</span>
                </button>
              </div>
            </motion.div>
          )}

          {currentStep === 'final-results' && (
            <motion.div 
              key="final"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-4xl w-full text-center space-y-12"
            >
              <div className="space-y-4">
                <Trophy className="w-32 h-32 mx-auto text-yellow-400 drop-shadow-[0_0_30px_rgba(250,204,21,0.5)]" />
                <h2 className="text-6xl md:text-8xl font-black uppercase italic leading-none">Légende du <span className="text-emerald-500">Quiz</span></h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 space-y-2">
                  <div className="text-5xl font-black text-emerald-400">{totalScore}</div>
                  <div className="text-xs font-bold uppercase tracking-widest opacity-40">Score Global</div>
                </div>
                <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 space-y-2">
                  <div className={`text-4xl font-black ${rank.color}`}>{rank.title}</div>
                  <div className="text-xs font-bold uppercase tracking-widest opacity-40">Ton Rang</div>
                </div>
                <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 space-y-2">
                  <div className="text-5xl font-black text-blue-400">{completedThemes.length}</div>
                  <div className="text-xs font-bold uppercase tracking-widest opacity-40">Thèmes Finis</div>
                </div>
              </div>

              <div className="p-10 rounded-[3rem] bg-zinc-900/50 border border-zinc-800 space-y-8">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-black uppercase italic tracking-widest opacity-60">Analyse de Performance</span>
                  <BarChart3 size={24} />
                </div>
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <span className="text-2xl font-black uppercase italic">Taux de Réussite</span>
                    <span className="text-4xl font-black text-emerald-500">{Math.round((totalScore / QUESTIONS.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-4 bg-black/50 rounded-full overflow-hidden p-1">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(totalScore / QUESTIONS.length) * 100}%` }}
                      className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full shadow-[0_0_15px_rgba(52,211,153,0.5)]"
                    />
                  </div>
                </div>
              </div>

              <button 
                onClick={restartAll}
                className="group flex items-center gap-4 mx-auto px-12 py-6 bg-white text-black font-black text-2xl rounded-full hover:scale-105 transition-transform active:scale-95 shadow-2xl"
              >
                <RotateCcw size={28} /> RECOMMENCER TOUT
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Stats */}
      {(currentStep === 'quiz' || currentStep === 'menu') && (
        <footer className="p-8 flex justify-between items-center bg-black/40 backdrop-blur-xl border-t border-white/5 relative z-10">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Score Global</span>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-black font-black text-xl shadow-lg shadow-emerald-500/20">
                  {totalScore}
                </div>
                <span className="text-zinc-500 font-black italic">POINTS</span>
              </div>
            </div>
          </div>
          
          {currentStep === 'quiz' && (
            <div className="text-right">
              <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Progression Thème</span>
              <div className="text-2xl font-black italic">
                {themeQuestionIndex + 1} <span className="opacity-20">/ {themeQuestions.length}</span>
              </div>
            </div>
          )}
        </footer>
      )}
    </div>
  );
}
