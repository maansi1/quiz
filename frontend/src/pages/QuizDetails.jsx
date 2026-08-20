import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Clock3, Trophy, BookOpen, Layers, Zap,
  ShieldCheck, ChevronLeft, Star, Users, Info, Sparkles
} from 'lucide-react';
import { api } from '../lib/api';
import { PageHeader } from '../components/layout/PageHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export const QuizDetails = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const [data, setData] = useState(null);
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    api.get(`/quizzes/${id}`).then(r => setData(r.data));
  }, [id]);

  const handleStartSequence = () => {
    setCountdown(3);
  };

  useEffect(() => {
    if (countdown === null) return;
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(t);
    } else {
      initiateQuiz();
    }
  }, [countdown]);

  const initiateQuiz = async () => {
    try {
      const r = await api.post(`/quizzes/${id}/start`);
      nav(`/attempt/${r.data.attemptId}`, {
        state: { quizId: id, attempt: r.data }
      });
    } catch (e) {
      setCountdown(null);
      alert('Initialization error. Deployment aborted.');
    }
  };

  if (!data) return (
    <div className="space-y-8 animate-pulse">
      <div className="h-16 w-2/3 bg-white/5 rounded-3xl" />
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 h-96 bg-white/5 rounded-[2.5rem]" />
        <div className="h-96 bg-white/5 rounded-[2.5rem]" />
      </div>
    </div>
  );

  const { quiz, questions } = data;

  return (
    <div className="relative">
      <AnimatePresence>
        {countdown !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#020617] flex flex-col items-center justify-center"
          >
            <motion.div
              key={countdown}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-[12rem] font-black font-[Space_Grotesk] gradient-text"
            >
              {countdown > 0 ? countdown : 'GO!'}
            </motion.div>
            <div className="text-xl font-black uppercase tracking-[0.5em] text-slate-500 mt-10">
              Synchronizing Assessment
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ x: -5 }}
        onClick={() => nav(-1)}
        className="flex items-center gap-3 text-slate-500 hover:text-white transition-colors font-black text-xs uppercase tracking-[0.2em] mb-12"
      >
        <ChevronLeft size={20} /> Abort and Return
      </motion.button>

      <div className="grid lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-2 space-y-10">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
               <Badge variant="primary" className="py-2 px-5 text-xs">{quiz.category?.name}</Badge>
               <div className="flex items-center gap-1.5 text-amber-400 font-black text-sm">
                  <Star size={18} fill="currentColor" /> 4.9 Mastery Rating
               </div>
               <div className="flex items-center gap-2 text-slate-500 font-bold text-sm">
                  <Users size={18} /> 2,431 Attempts
               </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-black font-[Space_Grotesk] tracking-tight leading-tight">
              {quiz.title}
            </h1>
            <p className="text-slate-400 text-xl font-medium leading-relaxed max-w-3xl">
              {quiz.description}
            </p>
          </div>

          <GlassCard className="p-10 bg-white/[0.02]">
            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-slate-500 mb-10 italic">Challenge Parameters</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Data Points', value: questions.length, icon: BookOpen, color: 'text-violet-400', sub: 'Questions' },
                { label: 'Window', value: `${quiz.durationMinutes}m`, icon: Clock3, color: 'text-cyan-400', sub: 'Duration' },
                { label: 'Threshold', value: `${quiz.passingScore}%`, icon: Trophy, color: 'text-emerald-400', sub: 'Pass Score' },
                { label: 'Complexity', value: quiz.difficulty, icon: ShieldCheck, color: 'text-amber-400', sub: 'Difficulty' },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center text-center group">
                  <div className={`h-16 w-16 rounded-[1.5rem] bg-white/5 border border-white/5 grid place-items-center mb-4 group-hover:scale-110 transition-transform ${item.color}`}>
                    <item.icon size={28} />
                  </div>
                  <div className="text-2xl font-black text-white">{item.value}</div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-600 mt-1">{item.sub}</div>
                </div>
              ))}
            </div>
          </GlassCard>

          <div className="space-y-6">
             <div className="flex items-center gap-3">
                <Info className="text-primary" size={24} />
                <h3 className="text-2xl font-black font-[Space_Grotesk]">Assessment Protocols</h3>
             </div>
             <div className="grid md:grid-cols-2 gap-6">
                <ProtocolItem icon={ShieldCheck} title="Strict Proctoring" desc="Anti-cheat measures are active. Tab switching is logged." />
                <ProtocolItem icon={Clock3} title="Hard Expiry" desc="Timer is authoritative. Unsubmitted data will be lost." />
                <ProtocolItem icon={Sparkles} title="XP Multiplier" desc="Completing on first attempt grants +200 bonus XP." />
                <ProtocolItem icon={Trophy} title="Elite Ranking" desc="Scores above 95% unlock 'Master' achievement." />
             </div>
          </div>
        </div>

        <div className="sticky top-32">
          <GlassCard className="p-10 bg-gradient-to-br from-primary/20 via-transparent to-secondary/10 border-primary/20 flex flex-col items-center text-center">
            <div className="h-24 w-24 rounded-[2.5rem] bg-white text-slate-950 shadow-[0_20px_50px_var(--primary-glow)] grid place-items-center mb-8 animate-float">
              <Play fill="currentColor" size={40} className="ml-1" />
            </div>

            <h3 className="text-3xl font-black font-[Space_Grotesk] leading-tight mb-4">
              Commence <br /> <span className="text-cyan-300">Challenge?</span>
            </h3>
            <p className="text-slate-400 font-medium mb-10 leading-relaxed">
              Once initiated, you cannot pause the session. Ensure your environment is optimal.
            </p>

            <Button onClick={handleStartSequence} variant="white" className="w-full py-5 text-xl font-black shadow-2xl">
              START MISSION
            </Button>

            <div className="mt-8 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
               <Zap size={14} className="text-primary" /> Potential Gain: 500 XP
            </div>
          </GlassCard>

          <p className="mt-8 text-center text-slate-600 text-xs font-bold uppercase tracking-widest leading-loose">
            "Knowledge is power. Information is liberating. Education is the premise of progress."
          </p>
        </div>
      </div>
    </div>
  );
};

const ProtocolItem = ({ icon: Icon, title, desc }) => (
  <div className="flex gap-4 p-5 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors">
    <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary grid place-items-center shrink-0">
      <Icon size={20} />
    </div>
    <div>
      <h4 className="font-bold text-white mb-1">{title}</h4>
      <p className="text-xs text-slate-500 font-medium leading-relaxed">{desc}</p>
    </div>
  </div>
);
