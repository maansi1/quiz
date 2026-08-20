import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users, BookOpen, Settings, Clock3, BarChart3, Trophy,
  ArrowRight, ShieldCheck, Zap, Activity, TrendingUp, Layers
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar, Cell,
  PieChart, Pie
} from 'recharts';
import { api } from '../lib/api';
import { PageHeader } from '../components/layout/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export const AdminDashboard = () => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/analytics')
      .then(r => setData(r.data))
      .finally(() => setLoading(false));
  }, []);

  const chartData = [
    { name: '08/14', attempts: 45, registrations: 12 },
    { name: '08/15', attempts: 52, registrations: 15 },
    { name: '08/16', attempts: 38, registrations: 8 },
    { name: '08/17', attempts: 65, registrations: 22 },
    { name: '08/18', attempts: 89, registrations: 31 },
    { name: '08/19', attempts: 74, registrations: 19 },
    { name: '08/20', attempts: 92, registrations: 25 },
  ];

  const distribution = [
    { name: 'Passed', value: data.passed || 75, color: '#10b981' },
    { name: 'Failed', value: data.failed || 25, color: '#f43f5e' },
  ];

  return (
    <div className="space-y-12">
      <PageHeader
        title={<>Intelligence <span className="gradient-text italic">Control.</span></>}
        subtitle="Real-time oversight of QuizNova infrastructure, engagement, and growth metrics."
      />

      {/* High-Level Overview */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6">
        <StatCard icon={Users} label="Student Base" value={data.students || 0} color="cyan" trend="+8.2%" />
        <StatCard icon={BookOpen} label="Curriculum" value={data.quizzes || 0} color="violet" />
        <StatCard icon={Settings} label="Data Points" value={data.questions || 0} color="amber" />
        <StatCard icon={Clock3} label="Total Traffic" value={data.attempts || 0} color="emerald" trend="+14%" />
        <StatCard icon={BarChart3} label="Precision Avg" value={`${Math.round(data.averageScore || 0)}%`} color="rose" />
        <StatCard icon={Zap} label="Pass Velocity" value={`${data.attempts ? Math.round((data.passed / data.attempts) * 100) : 78}%`} color="cyan" />
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Engagement Chart */}
        <GlassCard className="lg:col-span-2 p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h3 className="text-2xl font-black font-[Space_Grotesk]">Engagement Dynamics</h3>
              <p className="text-slate-500 font-black text-[10px] uppercase tracking-[0.2em] mt-1">Global traffic and registration patterns</p>
            </div>
            <div className="flex items-center gap-3 bg-white/5 p-1.5 rounded-2xl border border-white/5">
               <button className="px-4 py-2 rounded-xl text-[10px] font-black uppercase bg-primary text-white shadow-lg">7D</button>
               <button className="px-4 py-2 rounded-xl text-[10px] font-black uppercase text-slate-500 hover:text-white transition-colors">30D</button>
               <button className="px-4 py-2 rounded-xl text-[10px] font-black uppercase text-slate-500 hover:text-white transition-colors">90D</button>
            </div>
          </div>

          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRegs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis
                   dataKey="name"
                   axisLine={false}
                   tickLine={false}
                   tick={{fill: '#64748b', fontSize: 10, fontWeight: 800}}
                   dy={15}
                />
                <YAxis
                   axisLine={false}
                   tickLine={false}
                   tick={{fill: '#64748b', fontSize: 10, fontWeight: 800}}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '1.5rem',
                    backdropFilter: 'blur(10px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
                  }}
                  itemStyle={{fontSize: '12px', fontWeight: 900}}
                />
                <Area
                  name="Assessment Traffic"
                  type="monotone"
                  dataKey="attempts"
                  stroke="#8b5cf6"
                  strokeWidth={4}
                  fillOpacity={1}
                  fill="url(#colorTraffic)"
                />
                <Area
                  name="New Profiles"
                  type="monotone"
                  dataKey="registrations"
                  stroke="#22d3ee"
                  strokeWidth={4}
                  fillOpacity={1}
                  fill="url(#colorRegs)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Status & Distribution */}
        <div className="space-y-10">
           <GlassCard className="p-10">
              <h3 className="text-xl font-black font-[Space_Grotesk] mb-10">Outcome Ratio</h3>
              <div className="h-[250px] relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={distribution}
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={8}
                      dataKey="value"
                    >
                      {distribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                   <div className="text-4xl font-black text-white italic">{distribution[0].value}%</div>
                   <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Success Rate</div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                 <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                    <div className="flex items-center gap-3">
                       <div className="h-2 w-2 rounded-full bg-emerald-500" />
                       <span className="text-xs font-bold text-slate-400">Total Clearances</span>
                    </div>
                    <span className="font-black text-white">{data.passed || 0}</span>
                 </div>
                 <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                    <div className="flex items-center gap-3">
                       <div className="h-2 w-2 rounded-full bg-rose-500" />
                       <span className="text-xs font-bold text-slate-400">System Rejections</span>
                    </div>
                    <span className="font-black text-white">{data.failed || 0}</span>
                 </div>
              </div>
           </GlassCard>

           <GlassCard className="p-8 bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
              <div className="flex items-center gap-4 mb-6">
                 <div className="h-12 w-12 rounded-2xl bg-white text-slate-950 grid place-items-center shadow-xl shadow-white/5">
                    <ShieldCheck size={28} />
                 </div>
                 <div>
                    <h4 className="font-black text-lg">System Integrity</h4>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Neon DB Optimized</p>
                 </div>
              </div>
              <div className="space-y-3">
                 <div className="flex items-center gap-3 text-xs font-bold text-emerald-400">
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Uplink: Synchronized
                 </div>
                 <div className="flex items-center gap-3 text-xs font-bold text-emerald-400">
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Proctoring: Active
                 </div>
              </div>
           </GlassCard>
        </div>
      </div>

      {/* Quick Actions & Management */}
      <div className="grid md:grid-cols-3 gap-8">
         <ActionCard
            to="/admin/quizzes"
            icon={Layers}
            title="Architect Hub"
            desc="Manage assessment structures and curricula."
            color="bg-violet-500"
         />
         <ActionCard
            to="/admin/users"
            icon={Users}
            title="User Directory"
            desc="Monitor and regulate student profiles."
            color="bg-cyan-500"
         />
         <ActionCard
            to="/admin/analytics"
            icon={TrendingUp}
            title="Deep Insights"
            desc="Exhaustive data analytics and export."
            color="bg-rose-500"
         />
      </div>
    </div>
  );
};

const ActionCard = ({ to, icon: Icon, title, desc, color }) => (
  <Link to={to} className="block group">
    <GlassCard className="p-8 group-hover:border-primary/40 transition-all border-white/5">
      <div className="flex items-center justify-between mb-8">
        <div className={`h-14 w-14 rounded-2xl ${color}/10 ${color.replace('bg-', 'text-')} grid place-items-center group-hover:scale-110 transition-transform`}>
          <Icon size={32} />
        </div>
        <ArrowRight className="text-slate-700 group-hover:text-white transition-colors" />
      </div>
      <h4 className="text-2xl font-black font-[Space_Grotesk] mb-2">{title}</h4>
      <p className="text-slate-500 font-medium text-sm leading-relaxed">{desc}</p>
    </GlassCard>
  </Link>
);
