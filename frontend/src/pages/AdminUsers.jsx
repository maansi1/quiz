import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Search, UserCheck, UserX, Mail,
  Calendar, Shield, Activity, ArrowUpRight,
  Filter, MoreHorizontal, ShieldCheck, Zap, Target
} from 'lucide-react';
import { api } from '../lib/api';
import { PageHeader } from '../components/layout/PageHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const r = await api.get('/admin/users');
      setUsers(r.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const toggleStatus = async (id) => {
    await api.patch(`/admin/users/${id}/status`);
    load();
  };

  const filteredUsers = users.filter(u =>
    (u.name + u.email).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-12">
      <PageHeader
        title={<>Personnel <span className="gradient-text italic">Intelligence.</span></>}
        subtitle="Regulate and monitor the global student base within the QuizNova ecosystem."
      />

      <div className="flex flex-col xl:flex-row gap-6 items-center">
         <GlassCard className="flex-1 p-2 border-white/5 bg-white/[0.02] w-full">
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={24} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by learner identity, email, or role clearance..."
                className="field pl-16 py-5 text-xl border-none bg-transparent"
              />
            </div>
         </GlassCard>
         <div className="flex gap-4 w-full xl:w-auto">
            <Button variant="secondary" className="px-8 py-4 text-xs font-black uppercase tracking-widest"><Filter size={18} /> Filters</Button>
            <Button variant="secondary" className="px-5 py-4"><MoreHorizontal size={20} /></Button>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        {filteredUsers.map((user, i) => (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            key={user.id}
          >
            <GlassCard className="h-full flex flex-col group relative overflow-hidden border-white/5 hover:border-cyan-500/20 transition-all duration-500">
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div className="h-20 w-20 rounded-[2rem] bg-gradient-to-br from-white/10 to-transparent p-[1px] shadow-2xl">
                  <div className="h-full w-full rounded-[30px] bg-slate-950 grid place-items-center font-black text-3xl text-white">
                    {user.name?.[0]}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                   <Badge variant={user.role === 'ADMIN' ? 'rose' : 'cyan'} className="px-4">
                     {user.role} Clearance
                   </Badge>
                   {user.role === 'ADMIN' && <div className="text-[8px] font-black text-rose-500 uppercase tracking-widest animate-pulse">System Sovereign</div>}
                </div>
              </div>

              <div className="mb-10 relative z-10">
                <h3 className="text-3xl font-black font-[Space_Grotesk] mb-2 group-hover:text-cyan-300 transition-colors leading-tight">{user.name}</h3>
                <div className="flex items-center gap-2 text-slate-500 font-bold text-sm">
                  <Mail size={16} className="text-slate-700" /> {user.email}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-10 relative z-10">
                 <div className="p-5 rounded-[2rem] bg-white/[0.02] border border-white/5">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-600 mb-2">Registration</div>
                    <div className="text-sm font-black text-white">{new Date(user.createdAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</div>
                 </div>
                 <div className="p-5 rounded-[2rem] bg-white/[0.02] border border-white/5">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-600 mb-2">Sync Status</div>
                    <div className={`flex items-center gap-2 text-xs font-black uppercase ${user.active ? 'text-emerald-400' : 'text-rose-400'}`}>
                      <div className={`h-1.5 w-1.5 rounded-full ${user.active ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
                      {user.active ? 'Linked' : 'Offline'}
                    </div>
                 </div>
              </div>

              <div className="mt-auto flex gap-4 relative z-10">
                {user.role !== 'ADMIN' && (
                  <Button
                    onClick={() => toggleStatus(user.id)}
                    variant={user.active ? 'danger' : 'white'}
                    className="flex-1 py-4 text-[10px] font-black uppercase tracking-widest"
                  >
                    {user.active ? <><UserX size={18} /> Sever Link</> : <><UserCheck size={18} /> Restore Link</>}
                  </Button>
                )}
                <Button variant="secondary" className="px-6 py-4 bg-white/5 border-white/5 hover:border-white/10">
                  <ArrowUpRight size={22} className="group-hover:scale-110 transition-transform" />
                </Button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {!loading && filteredUsers.length === 0 && (
        <div className="py-40 text-center glass-morphism rounded-[3rem] border-dashed border-white/10">
           <div className="h-24 w-24 rounded-3xl bg-white/5 grid place-items-center mx-auto mb-8">
              <Zap size={40} className="text-slate-700" />
           </div>
           <div className="text-slate-500 font-black text-2xl font-[Space_Grotesk] italic uppercase tracking-widest">No Intelligence Found.</div>
           <p className="text-slate-600 font-medium text-lg mt-3">Try adjusting your identity filters.</p>
        </div>
      )}
    </div>
  );
};
