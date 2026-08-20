import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Crown, ArrowUp, Star, Zap, Target } from 'lucide-react';
import { api } from '../lib/api';
import { PageHeader } from '../components/layout/PageHeader';
import { GlassCard } from '../components/ui/GlassCard';

export const Leaderboard = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/attempts').then(r => {
      const map = {};
      r.data.forEach(a => {
        const name = a.user?.name || 'Ghost Learner';
        map[name] = Math.max(map[name] || 0, a.percentage);
      });
      const sorted = Object.entries(map)
        .map(([name, score]) => ({ name, score }))
        .sort((a, b) => b.score - a.score);
      setData(sorted);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-16">
      <PageHeader
        title={<>The <span className="gradient-text italic">Global Elite.</span></>}
        subtitle="The top-tier cognitive patterns from around the globe. Prove your dominance."
      />

      {/* Podium Section */}
      <div className="grid md:grid-cols-3 gap-10 items-end px-4">
        {/* Second Place */}
        <PodiumItem
          item={data[1]}
          rank={2}
          delay={0.2}
          color="bg-slate-300"
          height="h-[280px]"
        />

        {/* First Place */}
        <PodiumItem
          item={data[0]}
          rank={1}
          delay={0}
          color="bg-amber-400"
          height="h-[340px]"
          isWinner
        />

        {/* Third Place */}
        <PodiumItem
          item={data[2]}
          rank={3}
          delay={0.4}
          color="bg-orange-500"
          height="h-[240px]"
        />
      </div>

      {/* Competitive List */}
      <GlassCard className="p-8 md:p-12">
        <div className="space-y-4">
          <div className="flex items-center gap-10 px-8 py-4 text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 italic border-b border-white/5 mb-6">
             <div className="w-12 text-center">Rank</div>
             <div className="flex-1">Learner Identity</div>
             <div className="w-32 text-right">Precision</div>
          </div>

          {data.slice(3).map((player, i) => (
            <motion.div
              key={player.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group flex items-center gap-8 p-6 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-primary/20 hover:bg-white/[0.04] transition-all"
            >
              <div className="w-12 text-center font-black text-slate-600 text-xl group-hover:text-primary transition-colors">
                #{i + 4}
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-white/10 to-transparent p-[1px]">
                <div className="h-full w-full rounded-[15px] bg-slate-950 grid place-items-center font-black text-white text-lg">
                  {player.name[0]}
                </div>
              </div>
              <div className="flex-1">
                <div className="font-bold text-xl text-slate-200">{player.name}</div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Active Campaign</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-black text-white italic tracking-tighter">{Math.round(player.score)}%</div>
                <div className="flex items-center justify-end gap-2 text-cyan-400 text-[10px] font-black uppercase tracking-widest mt-1">
                   <ArrowUp size={12} strokeWidth={4} /> Streak Level
                </div>
              </div>
            </motion.div>
          ))}

          {!loading && data.length === 0 && (
            <div className="py-32 text-center">
               <div className="h-24 w-24 rounded-[2rem] bg-white/5 border border-dashed border-white/10 grid place-items-center mx-auto mb-8">
                 <Zap className="text-slate-600" size={40} />
               </div>
              <div className="text-slate-500 font-black text-2xl font-[Space_Grotesk] italic uppercase tracking-widest">Zone Inactive.</div>
              <p className="text-slate-600 font-medium text-lg mt-3">Initiate an assessment to claim your position in the elite hierarchy.</p>
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
};

const PodiumItem = ({ item, rank, delay, color, height, isWinner }) => {
  if (!item) return <div className={`hidden md:block ${height} rounded-[3rem] bg-white/[0.02] border border-dashed border-white/10`} />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.23, 1, 0.32, 1] }}
      className="flex flex-col items-center group"
    >
      <div className={`relative mb-10 ${isWinner ? 'scale-110' : ''}`}>
        <div className={`h-24 w-24 rounded-[2.5rem] p-[2px] bg-gradient-to-br ${isWinner ? 'from-amber-300 to-orange-600 shadow-[0_20px_60px_-15px_rgba(245,158,11,0.5)]' : 'from-slate-400 to-slate-800'}`}>
           <div className="h-full w-full rounded-[22px] bg-slate-950 grid place-items-center font-black text-4xl text-white">
              {item.name[0]}
           </div>
        </div>
        <div className={`absolute -bottom-4 -right-4 h-12 w-12 rounded-2xl border-4 border-slate-950 grid place-items-center shadow-xl ${color}`}>
           {rank === 1 ? <Crown size={24} className="text-slate-950" /> : <Medal size={24} className="text-slate-950" />}
        </div>
        {isWinner && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-20px] border-2 border-dashed border-amber-400/20 rounded-full pointer-events-none"
          />
        )}
      </div>

      <GlassCard className={`w-full ${height} p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group-hover:border-white/20 transition-all`}>
         {isWinner && <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-300 via-orange-500 to-amber-300" />}

         <div className="text-2xl font-black font-[Space_Grotesk] text-white truncate w-full mb-1">{item.name}</div>
         <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-6 italic">Tier {rank} Pattern</div>

         <div className={`text-5xl font-black tracking-tighter italic ${isWinner ? 'gradient-text' : 'text-slate-300'}`}>
           {Math.round(item.score)}%
         </div>
         <div className="mt-8 flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5">
            <Target size={14} className="text-emerald-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Peak Performance</span>
         </div>
      </GlassCard>
    </motion.div>
  );
};
