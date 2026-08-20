import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from './GlassCard';

export const StatCard = ({ icon: Icon, label, value, trend, color = 'cyan' }) => {
  const colors = {
    cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    violet: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
    rose: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  };

  return (
    <GlassCard className="p-8 group relative overflow-hidden">
      {/* Background Glow */}
      <div className={`absolute -bottom-10 -right-10 w-24 h-24 rounded-full blur-[60px] opacity-0 group-hover:opacity-20 transition-opacity duration-700 ${colors[color].split(' ')[1]}`} />

      <div className="flex items-start justify-between relative z-10">
        <div className={`p-4 rounded-2xl border ${colors[color]} group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-black/20`}>
          <Icon size={28} />
        </div>
        {trend && (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[9px] font-black uppercase tracking-widest text-slate-500 group-hover:text-emerald-400 transition-colors">
            {trend}
          </div>
        )}
      </div>

      <div className="mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-black font-[Space_Grotesk] tracking-tighter text-white"
        >
          {value}
        </motion.div>
        <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mt-2 group-hover:text-primary transition-colors">
          {label}
        </div>
      </div>
    </GlassCard>
  );
};
