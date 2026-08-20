import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock3, CheckCircle2, XCircle, ArrowRight, Calendar, Filter, Database, Search } from 'lucide-react';
import { api } from '../lib/api';
import { PageHeader } from '../components/layout/PageHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const History = () => {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/attempts')
      .then(r => setAttempts(r.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-12">
      <PageHeader
        title={<>Deployment <span className="gradient-text italic">Chronicles.</span></>}
        subtitle="Review every operational milestone and monitor your intellectual evolution."
      />

      <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-8">
         <div className="relative group w-full max-w-md">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={18} />
            <input placeholder="Filter by assessment name..." className="field pl-12 py-3 text-sm" />
         </div>
         <div className="flex gap-4">
            <Button variant="secondary" className="px-5 py-2.5 text-xs uppercase tracking-widest"><Filter size={14} /> Refine</Button>
            <Button variant="secondary" className="px-5 py-2.5 text-xs uppercase tracking-widest"><Database size={14} /> Export Logs</Button>
         </div>
      </div>

      <GlassCard className="overflow-hidden border-white/5 p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">
                <th className="px-10 py-6">Operation Subject</th>
                <th className="px-10 py-6">Timestamp</th>
                <th className="px-10 py-6">Outcome</th>
                <th className="px-10 py-6 text-center">Precision</th>
                <th className="px-10 py-6">Window Used</th>
                <th className="px-10 py-6 text-right">Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {attempts.map((item, i) => (
                <motion.tr
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={item.id}
                  className="hover:bg-white/[0.03] transition-colors group cursor-default"
                >
                  <td className="px-10 py-8">
                    <div className="font-black text-xl text-white group-hover:text-primary transition-colors">{item.quiz?.title}</div>
                    <div className="flex gap-3 mt-2">
                      <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{item.quiz?.category?.name}</span>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-3 text-slate-400 font-bold text-sm">
                      <Calendar size={16} className="text-slate-600" />
                      {new Date(item.startedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                    <div className="text-[10px] text-slate-600 font-black mt-1 ml-7">
                      {new Date(item.startedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <Badge variant={item.passed ? 'emerald' : 'rose'}>
                      {item.passed ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                      {item.passed ? 'PASSED' : 'FAILED'}
                    </Badge>
                  </td>
                  <td className="px-10 py-8 text-center">
                    <div className={`text-3xl font-black italic tracking-tighter ${item.passed ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {Math.round(item.percentage)}%
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-3 text-slate-400 font-black text-xs uppercase tracking-widest">
                      <Clock3 size={16} className="text-slate-600" />
                      {Math.floor(item.timeTakenSeconds / 60)}m {item.timeTakenSeconds % 60}s
                    </div>
                  </td>
                  <td className="px-10 py-8 text-right">
                    <Link to={`/attempt/${item.id}`} state={{ quizId: item.quiz?.id, attempt: item }}>
                      <button className="h-12 w-12 rounded-[1rem] bg-white/5 grid place-items-center hover:bg-primary hover:text-white transition-all ml-auto group-hover:scale-110">
                        <ArrowRight size={20} />
                      </button>
                    </Link>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>

          {!loading && attempts.length === 0 && (
            <div className="py-40 text-center">
               <div className="h-24 w-24 rounded-3xl bg-white/5 grid place-items-center mx-auto mb-8 border border-dashed border-white/10">
                  <Database size={40} className="text-slate-600" />
               </div>
              <div className="text-slate-500 font-black text-2xl font-[Space_Grotesk] italic mb-3 uppercase tracking-widest">Archive Empty.</div>
              <p className="text-slate-600 font-medium text-lg max-w-sm mx-auto">Your operational history will materialize once you engage with our assessments.</p>
              <Link to="/quizzes" className="mt-10 inline-block">
                <Button variant="primary" className="px-8">Engage First Objective</Button>
              </Link>
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
};
