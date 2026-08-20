import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen, BarChart3, CheckCircle2, Trophy,
  ArrowRight, Clock3, Zap, Flame, Target, Star
} from 'lucide-react';
import { api } from '../lib/api';
import { PageHeader } from '../components/layout/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';

export const Dashboard = () => {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    api.get('/attempts')
      .then(r => setAttempts(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const avgScore = attempts.length
    ? Math.round(attempts.reduce((acc, curr) => acc + curr.percentage, 0) / attempts.length)
    : 0;

  const passedCount = attempts.filter(a => a.passed).length;
  const bestScore = attempts.length ? Math.round(Math.max(...attempts.map(a => a.percentage))) : 0;
  const xp = (attempts.length * 100) + (passedCount * 150);

  return (
    <div className="space-y-12">
      <PageHeader
        title={<>Forge your <span className="gradient-text italic">intellectual legacy.</span></>}
        subtitle="Analyze your performance, overcome challenges, and scale the global leaderboard."
      />

      {/* Gamified Hero Section */}
      <div className="grid lg:grid-cols-3 gap-8">
        <GlassCard className="lg:col-span-2 p-10 bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-150" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-4 mb-8">
               <div className="px-5 py-2 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                 <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                 <span className="text-xs font-black uppercase tracking-widest text-emerald-400">Level 12 Architect</span>
               </div>
               <div className="px-5 py-2 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                 <Flame className="text-orange-400" size={16} />
                 <span className="text-xs font-black uppercase tracking-widest text-orange-400">7 Day Streak</span>
               </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-black font-[Space_Grotesk] tracking-tight mb-4">
              You're on a roll, <span className="text-primary">{user.name.split(' ')[0]}!</span>
            </h2>
            <p className="text-slate-400 text-lg font-medium max-w-xl mb-10">
              You've earned <b className="text-white">{xp} XP</b> this season. Only 520 XP until you reach <b className="text-primary">Level 13</b>.
            </p>

            <div className="space-y-4 max-w-2xl">
               <div className="flex justify-between items-end">
                 <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Current Mastery Level</span>
                 <span className="text-xl font-black text-white italic">82%</span>
               </div>
               <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden p-1 border border-white/5">
                 <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '82%' }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full shadow-[0_0_20px_var(--primary-glow)]"
                 />
               </div>
            </div>
          </div>

          <Trophy className="absolute bottom-10 right-10 text-white/5 group-hover:text-primary/10 transition-all duration-700 group-hover:rotate-12 group-hover:scale-125" size={240} />
        </GlassCard>

        <GlassCard className="p-10 flex flex-col justify-between bg-gradient-to-br from-secondary/10 to-transparent">
           <div className="space-y-6">
             <div className="h-16 w-16 rounded-3xl bg-white text-slate-950 grid place-items-center shadow-2xl shadow-white/10 animate-float">
               <Star size={32} fill="currentColor" />
             </div>
             <h3 className="text-3xl font-black font-[Space_Grotesk] leading-tight">
               Unlock your next <br />
               <span className="gradient-text">Achievement.</span>
             </h3>
             <p className="text-slate-400 font-medium leading-relaxed">
               Take a challenge in a new category to expand your skill radar and earn bonus XP.
             </p>
           </div>

           <Link to="/quizzes" className="mt-12">
             <Button variant="white" className="w-full py-5 text-lg group">
               Browse Challenges <ArrowRight className="group-hover:translate-x-2 transition-transform" />
             </Button>
           </Link>
        </GlassCard>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={BookOpen} label="Campaigns Initiated" value={attempts.length} color="violet" trend="+12% weekly" />
        <StatCard
          icon={BarChart3}
          label="Precision Rating"
          value={`${avgScore}%`}
          color="cyan"
          trend={avgScore >= 70 ? 'Optimal Performance' : ''}
        />
        <StatCard icon={Target} label="Goals Achieved" value={passedCount} color="emerald" />
        <StatCard icon={Trophy} label="Apex Performance" value={`${bestScore}%`} color="amber" />
      </div>

      {/* Main Content Sections */}
      <div className="grid lg:grid-cols-3 gap-10">
        <GlassCard className="lg:col-span-2 p-10">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-2xl font-black font-[Space_Grotesk]">Recent Deployments</h2>
              <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-1">Your latest assessment data</p>
            </div>
            <Link to="/history">
              <Button variant="ghost" className="text-xs uppercase tracking-widest px-6">Access Logs</Button>
            </Link>
          </div>

          <div className="space-y-5">
            {attempts.slice(0, 5).map((attempt, i) => (
              <motion.div
                key={attempt.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group flex items-center justify-between p-6 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-primary/30 hover:bg-white/[0.05] transition-all"
              >
                <div className="flex items-center gap-6">
                   <div className={`h-14 w-14 rounded-2xl grid place-items-center shadow-lg ${
                     attempt.passed
                     ? 'bg-emerald-500/10 text-emerald-400 shadow-emerald-500/5'
                     : 'bg-rose-500/10 text-rose-400 shadow-rose-500/5'
                   }`}>
                    {attempt.passed ? <CheckCircle2 size={28} /> : <Clock3 size={28} />}
                   </div>
                   <div>
                    <div className="font-black text-xl tracking-tight">{attempt.quiz?.title}</div>
                    <div className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1">
                      {new Date(attempt.startedAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                    </div>
                   </div>
                </div>
                <div className="flex items-center gap-10">
                  <div className="text-right">
                    <div className={`text-2xl font-black italic ${attempt.passed ? 'text-emerald-300' : 'text-rose-300'}`}>
                      {Math.round(attempt.percentage)}%
                    </div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mt-0.5">
                      {attempt.passed ? 'Objective Cleared' : 'Objective Failed'}
                    </div>
                  </div>
                  <Link to={`/attempt/${attempt.id}`}>
                    <div className="h-12 w-12 rounded-2xl bg-white/5 grid place-items-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <ArrowRight size={22} />
                    </div>
                  </Link>
                </div>
              </motion.div>
            ))}
            {!loading && attempts.length === 0 && (
              <div className="py-24 text-center glass-morphism rounded-[3rem] border-dashed">
                <div className="text-slate-500 font-bold text-lg mb-6 italic">No assessment data detected in this sector.</div>
                <Link to="/quizzes">
                  <Button variant="primary" className="px-10">Initiate First Challenge</Button>
                </Link>
              </div>
            )}
          </div>
        </GlassCard>

        <div className="space-y-8">
           <GlassCard className="p-8 border-primary/20 bg-primary/5">
              <h3 className="text-xl font-black font-[Space_Grotesk] mb-4">Daily Intelligence</h3>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 mb-4">
                 <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Top Category</div>
                 <div className="text-lg font-bold text-white">Fullstack Engineering</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                 <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Weekly Accuracy</div>
                 <div className="text-lg font-bold text-emerald-400">92.4% Optimal</div>
              </div>
           </GlassCard>

           <GlassCard className="p-8">
              <h3 className="text-xl font-black font-[Space_Grotesk] mb-6">World Ranking</h3>
              <div className="space-y-5">
                {[
                  { name: 'Rahul K.', rank: 1, score: 98 },
                  { name: 'Sanya M.', rank: 2, score: 96 },
                  { name: 'You', rank: 18, score: 92, self: true },
                ].map((item) => (
                  <div key={item.name} className={`flex items-center gap-4 p-4 rounded-2xl ${item.self ? 'bg-primary/20 border border-primary/30' : 'bg-white/5'}`}>
                    <div className={`h-8 w-8 rounded-xl grid place-items-center font-black text-xs ${item.rank <= 3 ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-400'}`}>
                      #{item.rank}
                    </div>
                    <div className="flex-1 font-bold text-sm">{item.name}</div>
                    <div className="font-black text-sm">{item.score}%</div>
                  </div>
                ))}
              </div>
              <Link to="/leaderboard" className="mt-8 block">
                <Button variant="ghost" className="w-full text-xs font-black uppercase tracking-[0.2em]">View Global Ranks</Button>
              </Link>
           </GlassCard>
        </div>
      </div>
    </div>
  );
};
