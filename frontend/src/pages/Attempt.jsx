import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock3, ChevronLeft, ChevronRight, CheckCircle2,
  XCircle, Trophy, ArrowRight, AlertCircle,
  Maximize2, Shield, Menu, Zap, Target, Sparkles, Award
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { api } from '../lib/api';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { StatCard } from '../components/ui/StatCard';
import { Certificate } from '../components/ui/Certificate';
import { AnimatedBackground } from '../components/animation/AnimatedBackground';

export const Attempt = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const state = useLocation().state;

  const [quizData, setQuizData] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitRef = useRef(false);
  const [result, setResult] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let attemptInfo = state?.attempt;
        let quizId = state?.quizId;

        // If state is missing (e.g., on refresh), fetch attempt details from API
        if (!attemptInfo || !quizId) {
          console.log('Attempting state recovery for ID:', id);
          const res = await api.get(`/attempts/${id}`);
          attemptInfo = res.data.attempt;
          quizId = res.data.attempt.quiz.id;
          console.log('Recovered Quiz ID:', quizId);

          // If already submitted, show results immediately
          if (attemptInfo.submitted) {
            console.log('Attempt already submitted. Showing results.');
            setResult({
              ...attemptInfo,
              correct: attemptInfo.correctAnswers,
              incorrect: attemptInfo.incorrectAnswers,
              percentage: attemptInfo.percentage,
              passed: attemptInfo.passed,
              timeTakenSeconds: attemptInfo.timeTakenSeconds
            });
            // We still need quiz data for the ResultView title
            const qRes = await api.get(`/quizzes/${quizId}`);
            setQuizData(qRes.data);
            return;
          }
        }

        const quizRes = await api.get(`/quizzes/${quizId}`);
        setQuizData(quizRes.data);

        // Robust expiry calculation
        const start = new Date(attemptInfo.startedAt).getTime();
        const durationMs = quizRes.data.quiz.durationMinutes * 60 * 1000;
        const expiryTime = attemptInfo.expiresAt ? new Date(attemptInfo.expiresAt).getTime() : (start + durationMs);

        const remaining = Math.max(0, Math.floor((expiryTime - Date.now()) / 1000));
        setSecondsLeft(isNaN(remaining) ? quizRes.data.quiz.durationMinutes * 60 : remaining);
      } catch (err) {
        console.error('Failed to recover attempt state:', err);
        nav('/quizzes');
      }
    };

    fetchData();
  }, [id, nav]);

  useEffect(() => {
    if (!quizData || result || isSubmitting) return;

    const timer = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizData, result, isSubmitting]);

  const handleSubmit = async () => {
    if (submitRef.current || result) return;
    submitRef.current = true;
    setIsSubmitting(true);
    setShowConfirm(false);

    const payload = {
      attemptId: Number(id),
      answers: Object.entries(answers).map(([questionId, optionId]) => ({
        questionId: Number(questionId),
        optionId: Number(optionId)
      }))
    };

    try {
      const r = await api.post(`/attempts/${id}/submit`, payload);
      setResult(r.data);
      if (r.data.passed) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#8b5cf6', '#22d3ee', '#f472b6']
        });
      }
    } catch (e) {
      console.error('Submission error details:', e.response || e);
      const backendMessage = e.response?.data?.message || e.response?.data || '';

      if (e.response?.status === 403) {
        alert(`Access Denied: ${backendMessage || 'You do not have permission to submit this attempt.'}`);
      } else {
        const statusText = e.response?.statusText || '';
        const errorMsg = typeof backendMessage === 'string' ? backendMessage : JSON.stringify(backendMessage);
        const msg = errorMsg || statusText || e.message || 'Transmission failure. Check connectivity.';
        alert(`Critical Sync Failure: ${msg}`);
      }

      submitRef.current = false;
      setIsSubmitting(false);
    }
  };

  if (!quizData) return (
    <div className="h-screen flex flex-col items-center justify-center space-y-6">
      <div className="h-16 w-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      <div className="text-sm font-black uppercase tracking-[0.4em] text-slate-500 animate-pulse">Establishing Secure Uplink</div>
    </div>
  );

  if (result) return <ResultView result={result} quiz={quizData.quiz} />;

  const questions = quizData.questions || [];
  const currentQ = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const safeSeconds = Number.isFinite(secondsLeft) ? Math.max(0, secondsLeft) : 0;
  const mm = String(Math.floor(safeSeconds / 60)).padStart(2, '0');
  const ss = String(safeSeconds % 60).padStart(2, '0');
  const progress = questions.length > 0 ? ((currentIdx + 1) / questions.length) * 100 : 0;
  const isTimeLow = safeSeconds < 120;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top HUD */}
      <header className="px-6 md:px-12 py-6 glass border-x-0 border-t-0 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/20 text-primary grid place-items-center">
                 <Shield size={20} />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Subject</div>
                <div className="font-black text-white text-lg tracking-tight">{quizData.quiz.title}</div>
              </div>
           </div>
           <div className="hidden md:flex h-10 w-px bg-white/10 mx-2" />
           <div className="hidden md:flex items-center gap-3">
              <Zap className="text-amber-400" size={18} />
              <span className="text-xs font-black uppercase tracking-widest text-slate-400 italic">520 XP AT STAKE</span>
           </div>
        </div>

        <div className="flex items-center gap-8">
           <div className={`px-6 py-3 rounded-2xl flex items-center gap-4 transition-all duration-500 border ${
             isTimeLow
             ? 'bg-rose-500/20 border-rose-500/40 text-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.2)] animate-pulse'
             : 'bg-white/5 border-white/10 text-cyan-400'
           }`}>
              <Clock3 size={20} />
              <span className="text-3xl font-black font-mono tracking-tighter leading-none">{mm}:{ss}</span>
           </div>

           <Button variant="danger" onClick={() => setShowConfirm(true)} className="hidden sm:flex px-6 py-3 text-xs uppercase tracking-widest">
             End Session
           </Button>
        </div>
      </header>

      {/* Progress HUD */}
      <div className="h-1.5 w-full bg-white/5 relative">
         <motion.div
           className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-secondary to-accent shadow-[0_0_15px_var(--primary-glow)]"
           animate={{ width: `${progress}%` }}
           transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
         />
      </div>

      <main className="flex-1 grid lg:grid-cols-[1fr_350px] gap-0">
        {/* Question Area */}
        <div className="p-6 md:p-12 lg:p-20 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02, y: -10 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="max-w-4xl mx-auto space-y-12"
            >
              <div>
                <Badge variant="primary" className="mb-6 py-1.5 px-4 text-[10px]">Question Intelligence {currentIdx + 1}</Badge>
                <h2 className="text-3xl md:text-5xl font-black font-[Space_Grotesk] leading-tight text-white tracking-tight">
                  {currentQ.questionText}
                </h2>
              </div>

              <div className="grid gap-5">
                {currentQ.options.map((option, i) => {
                  const isSelected = answers[currentQ.id] === option.id;
                  return (
                    <motion.button
                      key={option.id}
                      whileHover={{ x: 10 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => setAnswers({ ...answers, [currentQ.id]: option.id })}
                      className={`w-full text-left p-6 md:p-8 rounded-[2rem] border-2 transition-all flex items-center gap-8 group relative overflow-hidden ${
                        isSelected
                        ? 'border-secondary bg-secondary/10 shadow-[0_15px_40px_rgba(34,211,238,0.15)]'
                        : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10'
                      }`}
                    >
                      {isSelected && (
                         <motion.div
                           layoutId="option-glow"
                           className="absolute inset-0 bg-gradient-to-r from-secondary/5 to-transparent pointer-events-none"
                         />
                      )}

                      <div className={`h-12 w-12 rounded-2xl flex items-center justify-center font-black text-xl transition-all duration-300 ${
                        isSelected ? 'bg-secondary text-slate-950 scale-110 shadow-lg' : 'bg-white/5 text-slate-500 group-hover:text-slate-300'
                      }`}>
                        {String.fromCharCode(65 + i)}
                      </div>
                      <span className={`text-xl md:text-2xl font-bold transition-colors ${isSelected ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                        {option.optionText}
                      </span>

                      <div className="ml-auto">
                        <AnimatePresence>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0, opacity: 0 }}
                            >
                              <CheckCircle2 className="text-secondary" size={32} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Sidebar Controls */}
        <aside className="hidden lg:block border-l border-white/5 bg-slate-950/20 backdrop-blur-xl p-10 overflow-y-auto">
           <div className="space-y-10">
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 mb-6 italic">Navigation Hub</h3>
                <div className="grid grid-cols-5 gap-3">
                  {questions.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentIdx(i)}
                      className={`h-10 rounded-xl font-black text-xs transition-all ${
                        i === currentIdx
                        ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-110 ring-2 ring-primary/20'
                        : answers[questions[i].id]
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20'
                          : 'bg-white/5 text-slate-600 border border-white/5 hover:bg-white/10 hover:text-slate-400'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5">
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6">Status Legends</h4>
                 <div className="space-y-4">
                    <LegendItem color="bg-primary" label="Active Interface" />
                    <LegendItem color="bg-emerald-500" label="Data Captured" />
                    <LegendItem color="bg-slate-700" label="Pending Input" />
                 </div>
              </div>

              <div className="space-y-4">
                 <div className="flex items-center gap-3 text-emerald-400 text-xs font-bold uppercase tracking-widest bg-emerald-500/10 p-4 rounded-2xl border border-emerald-500/10">
                    <Shield size={16} /> Secure Sync Active
                 </div>
                 <div className="flex items-center gap-3 text-cyan-400 text-xs font-bold uppercase tracking-widest bg-cyan-500/10 p-4 rounded-2xl border border-cyan-500/10">
                    <Target size={16} /> Precision Tracking
                 </div>
              </div>
           </div>
        </aside>
      </main>

      {/* Footer Navigation */}
      <footer className="px-6 md:px-12 py-8 glass border-x-0 border-b-0 flex items-center justify-between">
         <Button
           variant="ghost"
           disabled={currentIdx === 0}
           onClick={() => setCurrentIdx(prev => prev - 1)}
           className="px-8"
         >
           <ChevronLeft /> PREVIOUS
         </Button>

         <div className="flex items-center gap-4">
           <span className="hidden sm:block text-xs font-black uppercase tracking-[0.2em] text-slate-500 italic">
             REMAINING: {Math.max(0, questions.length - answeredCount)} UNITS
           </span>
           {currentIdx === questions.length - 1 ? (
             <Button
               onClick={() => setShowConfirm(true)}
               variant="primary"
               className="px-12 py-4 text-sm uppercase tracking-widest animate-glow"
             >
               TRANSMIT DATA
             </Button>
           ) : (
             <Button
               variant="white"
               onClick={() => setCurrentIdx(prev => prev + 1)}
               className="px-12 py-4 text-sm uppercase tracking-widest"
             >
               NEXT PHASE <ChevronRight />
             </Button>
           )}
         </div>
      </footer>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 z-[100] grid place-items-center p-6 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-lg glass p-10 md:p-12 rounded-[3rem] text-center"
            >
              <div className="h-20 w-20 rounded-[2rem] bg-amber-400/20 text-amber-400 grid place-items-center mx-auto mb-8">
                <AlertCircle size={40} />
              </div>
              <h3 className="text-3xl font-black font-[Space_Grotesk] mb-4 text-white">Finalize Assessment?</h3>
              <p className="text-slate-400 font-medium mb-10 leading-relaxed">
                You have captured <b className="text-white">{Object.keys(answers).length}</b> data points out of <b className="text-white">{questions.length}</b>. Unanswered questions will be logged as zero.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="white" onClick={handleSubmit} loading={isSubmitting} className="flex-1 py-4 uppercase tracking-widest">
                  CONFIRM TRANSMISSION
                </Button>
                <Button variant="secondary" onClick={() => setShowConfirm(false)} className="px-10 py-4 uppercase tracking-widest">
                  ABORT
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ResultView = ({ result, quiz }) => {
  const nav = useNavigate();
  const [showCert, setShowCert] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="min-h-screen grid place-items-center p-6 relative overflow-hidden">
      <AnimatedBackground />

      <AnimatePresence>
        {showCert && (
          <Certificate
            user={user}
            quiz={quiz}
            score={result.percentage}
            date={new Date().toLocaleDateString()}
            onClose={() => setShowCert(false)}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl"
      >
        <GlassCard className="p-10 md:p-20 text-center relative overflow-hidden" hover={false}>
          {/* Animated Background Highlights */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-accent" />
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-secondary/20 rounded-full blur-[100px]" />

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className={`mx-auto h-24 w-24 rounded-[2.5rem] grid place-items-center shadow-2xl transition-all duration-700 ${
              result.passed
              ? 'bg-emerald-500 text-white shadow-emerald-500/40 rotate-[360deg]'
              : 'bg-rose-500 text-white shadow-rose-500/40'
            }`}>
              {result.passed ? <Trophy size={48} /> : <AlertCircle size={48} />}
            </div>

            <div className="mt-12 space-y-2">
               <div className={`text-sm font-black uppercase tracking-[0.5em] ${result.passed ? 'text-emerald-400' : 'text-rose-400'}`}>
                 MISSION {result.passed ? 'SUCCESSFUL' : 'TERMINATED'}
               </div>
               <h2 className="text-8xl md:text-[10rem] font-black font-[Space_Grotesk] leading-none tracking-tighter text-white">
                 {Math.round(result.percentage)}<span className="text-4xl text-slate-500">%</span>
               </h2>
            </div>

            <p className="text-slate-400 text-xl font-medium mt-10 max-w-xl mx-auto leading-relaxed italic">
              {result.passed
                ? "Exceptional synchronization. Your cognitive patterns align with the highest tiers of this subject."
                : "Operational failure detected. Recalibrate your knowledge base and re-initiate the assessment."}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
              <ResultStat icon={CheckCircle2} label="Precision" value={result.correct} color="emerald" sub="Correct" />
              <ResultStat icon={XCircle} label="Deviations" value={result.incorrect} color="rose" sub="Incorrect" />
              <ResultStat icon={Sparkles} label="XP Earned" value={`+${result.passed ? 500 : 50}`} color="violet" sub="Gamification" />
              <ResultStat icon={Clock3} label="Duration" value={`${Math.floor(result.timeTakenSeconds / 60)}m`} color="cyan" sub="Time Taken" />
            </div>

            <div className="flex flex-col sm:flex-row gap-6 mt-20 justify-center">
               {result.passed && (
                 <Button onClick={() => setShowCert(true)} className="px-10 py-5 text-sm uppercase tracking-widest shadow-xl bg-amber-500 hover:bg-amber-600 text-slate-950">
                    <Award size={20} /> Claim Certification
                 </Button>
               )}
               <Button variant="white" onClick={() => nav('/history')} className="px-10 py-5 text-sm uppercase tracking-widest shadow-xl">
                 LOGS HISTORY
               </Button>
               <Button onClick={() => nav('/quizzes')} className="px-10 py-5 text-sm uppercase tracking-widest shadow-xl group">
                 NEW MISSIONS <ArrowRight className="group-hover:translate-x-2 transition-transform" />
               </Button>
            </div>
          </motion.div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

const ResultStat = ({ icon: Icon, label, value, color, sub }) => {
  const colors = {
    emerald: 'text-emerald-400 bg-emerald-500/10',
    rose: 'text-rose-400 bg-rose-500/10',
    violet: 'text-violet-400 bg-violet-500/10',
    cyan: 'text-cyan-400 bg-cyan-500/10',
  };
  return (
    <div className="p-6 rounded-[2rem] bg-white/[0.02] border border-white/5 flex flex-col items-center">
      <Icon size={24} className={`mb-4 ${colors[color].split(' ')[0]}`} />
      <div className="text-3xl font-black text-white">{value}</div>
      <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mt-1">{label}</div>
    </div>
  );
};

const LegendItem = ({ color, label }) => (
  <div className="flex items-center gap-3">
    <div className={`h-2.5 w-2.5 rounded-full ${color}`} />
    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{label}</span>
  </div>
);
