import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Lock, ArrowRight, Trophy, Zap, Star } from 'lucide-react';
import { api } from '../lib/api';
import { Button } from '../components/ui/Button';
import { AnimatedBackground } from '../components/animation/AnimatedBackground';

export const Login = () => {
  const nav = useNavigate();
  const [email, setEmail] = useState('admin@quiznova.dev');
  const [password, setPassword] = useState('Admin@12345');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const r = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', r.data.token);
      localStorage.setItem('user', JSON.stringify(r.data.user));
      nav(r.data.user.role === 'ADMIN' ? '/admin' : '/');
    } catch (z) {
      setError(z.response?.data?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      <AnimatedBackground />

      {/* Left Side: Hero Visualization */}
      <div className="hidden lg:flex flex-1 flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="relative z-10 text-center max-w-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex p-4 rounded-3xl bg-primary/20 text-primary mb-8 animate-glow"
          >
            <ShieldCheck size={48} />
          </motion.div>
          <h1 className="text-6xl font-black font-[Space_Grotesk] tracking-tight mb-6 leading-tight">
            Test. Compete. <br />
            <span className="gradient-text italic">Master.</span>
          </h1>
          <p className="text-slate-400 text-xl font-medium mb-12">
            The elite assessment platform designed for modern learners. Join 10k+ students achieving excellence today.
          </p>

          <div className="grid grid-cols-2 gap-4 text-left">
            <FeatureCard icon={Trophy} label="10K+ Assessments" />
            <FeatureCard icon={Zap} label="Real-time Ranking" />
            <FeatureCard icon={Star} label="Smart Analytics" />
            <FeatureCard icon={ShieldCheck} label="Secure Proctoring" />
          </div>
        </div>

        {/* Floating Cards Background Decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <FloatingDecoration
            icon={Trophy}
            color="text-amber-400"
            top="15%" left="10%" delay={0}
            label="NEW HIGH SCORE"
            sub="96% Achievement"
          />
          <FloatingDecoration
            icon={Zap}
            color="text-cyan-400"
            top="65%" right="15%" delay={1}
            label="LEVEL UP"
            sub="+240 XP Earned"
          />
          <FloatingDecoration
            icon={Star}
            color="text-violet-400"
            bottom="15%" left="20%" delay={2}
            label="STREAK"
            sub="7 Day Fire 🔥"
          />
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md glass-morphism rounded-[2.5rem] p-10 md:p-14 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

          <div className="mb-10">
            <h2 className="text-4xl font-black font-[Space_Grotesk] mb-2 tracking-tight">Welcome Back.</h2>
            <p className="text-slate-400 font-medium">Continue your journey to mastery.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="field-label">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  required type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="name@example.com" className="field pl-12"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="field-label">Secure Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  required type="password" value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••" className="field pl-12"
                />
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm font-bold p-4 rounded-2xl flex items-start gap-3"
              >
                <div className="h-2 w-2 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                {error}
              </motion.div>
            )}

            <Button
              type="submit"
              className="w-full py-4 text-lg"
              loading={loading}
              icon={<ArrowRight />}
            >
              Sign In to QuizNova
            </Button>

            <div className="flex flex-col gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Demo Access</span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => { setEmail('admin@quiznova.dev'); setPassword('Admin@12345'); }}
                  className="text-[10px] font-bold text-slate-400 hover:text-white transition-colors text-left"
                >
                  Admin: admin@quiznova.dev / Admin@12345
                </button>
                <button
                  type="button"
                  onClick={() => { setEmail('student@quiznova.dev'); setPassword('Student@12345'); }}
                  className="text-[10px] font-bold text-slate-400 hover:text-white transition-colors text-right"
                >
                  Student: student@quiznova.dev / Student@12345
                </button>
              </div>
            </div>
          </form>

          <div className="mt-12 pt-8 border-t border-white/5 text-center flex flex-col gap-4">
            <p className="text-slate-500 font-medium">
              New to the platform? {' '}
              <Link to="/register" className="text-cyan-400 font-bold hover:underline transition-all">
                Create Account
              </Link>
            </p>
            <button
              onClick={() => { localStorage.clear(); window.location.reload(); }}
              className="text-[10px] font-black uppercase tracking-widest text-slate-700 hover:text-primary transition-colors"
            >
              Reset Session Data
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, label }) => (
  <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5">
    <div className="p-2 rounded-xl bg-primary/10 text-primary">
      <Icon size={20} />
    </div>
    <span className="font-bold text-sm text-slate-200">{label}</span>
  </div>
);

const FloatingDecoration = ({ icon: Icon, color, top, left, right, bottom, delay, label, sub }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{
      opacity: 0.4,
      y: [0, -20, 0],
    }}
    transition={{
      opacity: { duration: 1, delay },
      y: { duration: 6, repeat: Infinity, ease: "linear", delay }
    }}
    style={{ top, left, right, bottom }}
    className="absolute glass p-5 rounded-[2rem] flex items-center gap-4 border-white/10"
  >
    <div className={`p-3 rounded-2xl bg-white/5 ${color}`}>
      <Icon size={24} />
    </div>
    <div className="hidden xl:block">
      <div className="font-black text-xs text-white">{label}</div>
      <div className="text-[10px] text-slate-500 font-bold">{sub}</div>
    </div>
  </motion.div>
);
