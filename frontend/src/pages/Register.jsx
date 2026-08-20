import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Lock, User, ArrowRight, CheckCircle2 } from 'lucide-react';
import { api } from '../lib/api';
import { Button } from '../components/ui/Button';
import { AnimatedBackground } from '../components/animation/AnimatedBackground';

export const Register = () => {
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const r = await api.post('/auth/register', { name, email, password });
      localStorage.setItem('token', r.data.token);
      localStorage.setItem('user', JSON.stringify(r.data.user));
      nav('/');
    } catch (z) {
      setError(z.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const calculateStrength = (pwd) => {
    if (!pwd) return 0;
    let strength = 0;
    if (pwd.length >= 8) strength += 25;
    if (/[A-Z]/.test(pwd)) strength += 25;
    if (/[0-9]/.test(pwd)) strength += 25;
    if (/[^A-Za-z0-9]/.test(pwd)) strength += 25;
    return strength;
  };

  const strength = calculateStrength(password);

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      <AnimatedBackground />

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-xl glass-morphism rounded-[2.5rem] p-10 md:p-14 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-secondary to-accent" />

          <div className="flex items-center gap-4 mb-10">
            <div className="h-12 w-12 rounded-2xl bg-primary/20 text-primary grid place-items-center">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-black font-[Space_Grotesk] tracking-tight">Create Elite Profile.</h2>
              <p className="text-slate-400 font-medium">Join the next generation of top performers.</p>
            </div>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="field-label">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={20} />
                  <input required value={name} onChange={e => setName(e.target.value)} placeholder="Rahul Kumar" className="field pl-12" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="field-label">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={20} />
                  <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" className="field pl-12" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="field-label">Secure Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={20} />
                <input required minLength={8} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="field pl-12" />
              </div>

              {/* Strength Indicator */}
              <div className="mt-4 px-1">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Security Strength</span>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${strength >= 75 ? 'text-emerald-400' : strength >= 50 ? 'text-amber-400' : 'text-rose-400'}`}>
                    {strength >= 75 ? 'Strong' : strength >= 50 ? 'Medium' : 'Weak'}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${strength}%` }}
                    className={`h-full transition-all duration-500 ${strength >= 75 ? 'bg-emerald-500' : strength >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`}
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm font-bold p-4 rounded-2xl flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-rose-400 shrink-0" />
                {error}
              </div>
            )}

            <Button type="submit" className="w-full py-4 text-lg" loading={loading} icon={<ArrowRight />}>
              Establish Profile
            </Button>
          </form>

          <div className="mt-10 pt-10 border-t border-white/5 text-center">
            <p className="text-slate-500 font-medium">
              Already a member? {' '}
              <Link to="/login" className="text-cyan-400 font-bold hover:underline transition-all">
                Sign In Instead
              </Link>
            </p>
          </div>
        </motion.div>
      </div>

      <div className="hidden xl:flex flex-1 flex-col items-center justify-center p-12 relative overflow-hidden bg-white/5">
         <div className="max-w-md text-center">
           <div className="h-20 w-20 rounded-3xl bg-primary/20 text-primary grid place-items-center mx-auto mb-10 animate-float">
             <CheckCircle2 size={40} />
           </div>
           <h3 className="text-4xl font-black font-[Space_Grotesk] mb-6">Elite Membership Benefits.</h3>
           <ul className="text-left space-y-6">
             <BenefitItem text="Access to premium assessment libraries" />
             <BenefitItem text="Personalized AI performance insights" />
             <BenefitItem text="Global leaderboard placement" />
             <BenefitItem text="Official verifiable certificates" />
           </ul>
         </div>
      </div>
    </div>
  );
};

const BenefitItem = ({ text }) => (
  <li className="flex items-center gap-4 group">
    <div className="h-6 w-6 rounded-full bg-emerald-500/20 text-emerald-400 grid place-items-center shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-all">
      <CheckCircle2 size={14} />
    </div>
    <span className="text-slate-400 font-medium group-hover:text-white transition-colors">{text}</span>
  </li>
);
