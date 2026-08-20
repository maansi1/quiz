import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, LogOut, BookOpen, Users, BarChart3,
  Trophy, ShieldCheck, Menu, X, Sun, Moon,
  Settings, Clock3, Search, Zap, Bell, ChevronRight
} from 'lucide-react';
import { AnimatedBackground } from '../animation/AnimatedBackground';

export const Shell = ({ children, theme, setTheme }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = user.role === 'ADMIN';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = isAdmin ? [
    { to: '/admin', icon: LayoutDashboard, label: 'Overview' },
    { to: '/admin/quizzes', icon: BookOpen, label: 'Quizzes' },
    { to: '/admin/users', icon: Users, label: 'Users' },
    { to: '/admin/analytics', icon: BarChart3, label: 'Intelligence' },
  ] : [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/quizzes', icon: BookOpen, label: 'Discovery' },
    { to: '/history', icon: Clock3, label: 'My Legacy' },
    { to: '/leaderboard', icon: Trophy, label: 'Global Elite' },
  ];

  const handleLogout = () => {
    localStorage.clear();
    nav('/login');
  };

  // Hide navigation in "Focus Mode" (e.g., during a quiz attempt)
  const isFocusMode = location.pathname.includes('/attempt/');

  if (isFocusMode) {
    return (
      <div className="min-h-screen grid-bg relative selection:bg-primary/30">
        <AnimatedBackground />
        <div className="relative z-10">{children}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen grid-bg relative selection:bg-primary/30">
      <AnimatedBackground />

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`fixed z-[70] inset-y-0 left-0 w-80 glass transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="p-8 pb-12 flex items-center gap-4">
            <div className="h-12 w-12 rounded-[1.25rem] bg-gradient-to-br from-primary to-secondary grid place-items-center shadow-xl shadow-primary/20">
              <ShieldCheck className="text-white" size={28} />
            </div>
            <div>
              <div className="font-black text-2xl font-[Space_Grotesk]">
                Quiz<span className="gradient-text">Nova</span>
              </div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Elite Assessment</div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 space-y-2">
            <div className="px-4 mb-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 italic">Menu Systems</div>
            {menuItems.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-4 px-5 py-4 rounded-[1.5rem] transition-all duration-300 group relative ${
                    isActive
                    ? 'bg-white/5 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.02]'
                  }`}
                >
                  <item.icon size={20} className={isActive ? 'text-cyan-400' : 'group-hover:text-primary transition-colors'} />
                  <span className="font-bold tracking-tight">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="active-nav"
                      className="absolute left-0 w-1 h-6 bg-primary rounded-r-full shadow-[0_0_15px_var(--primary-glow)]"
                    />
                  )}
                  <ChevronRight size={14} className={`ml-auto opacity-0 group-hover:opacity-40 transition-all ${isActive ? 'translate-x-0' : '-translate-x-2'}`} />
                </Link>
              );
            })}
          </nav>

          {/* Footer Section */}
          <div className="p-8 space-y-4">
            <div className="p-5 rounded-[2rem] bg-white/5 border border-white/5 mb-6">
               <div className="flex items-center gap-3 mb-3">
                 <div className="h-8 w-8 rounded-xl bg-primary/20 text-primary grid place-items-center">
                   <Zap size={16} />
                 </div>
                 <span className="text-xs font-black uppercase tracking-widest text-slate-400">XP Progress</span>
               </div>
               <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                 <div className="h-full bg-gradient-to-r from-primary to-secondary w-[82%]" />
               </div>
               <div className="flex justify-between mt-2">
                 <span className="text-[10px] font-bold text-slate-500">LEVEL 12</span>
                 <span className="text-[10px] font-bold text-slate-500">82%</span>
               </div>
            </div>

            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 text-slate-400 hover:text-white transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              <span className="font-bold text-sm">{theme === 'dark' ? 'Day Theme' : 'Night Theme'}</span>
            </button>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-rose-300/60 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
            >
              <LogOut size={20} />
              <span className="font-bold text-sm">Terminate Session</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="lg:ml-80 min-h-screen relative z-10">
        {/* Top Navigation Bar */}
        <header className={`sticky top-0 z-[50] px-6 md:px-10 py-5 transition-all duration-500 ${
          scrolled ? 'bg-slate-950/40 backdrop-blur-2xl py-4 border-b border-white/5' : 'bg-transparent'
        }`}>
          <div className="flex items-center justify-between">
            <button
              className="lg:hidden p-3 rounded-2xl bg-white/5 text-slate-300"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu />
            </button>

            <div className="hidden lg:block">
               <div className="flex items-center gap-3">
                 <h2 className="text-white font-black text-2xl font-[Space_Grotesk]">
                  {isAdmin ? 'ADMIN CONSOLE' : 'ELITE WORKSPACE'}
                 </h2>
                 <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest animate-pulse-slow">
                   SECURE MODE
                 </div>
               </div>
            </div>

            <div className="flex items-center gap-4 md:gap-8">
              <div className="relative hidden sm:block">
                <Bell size={22} className="text-slate-400 hover:text-white cursor-pointer transition-colors" />
                <div className="absolute -top-1 -right-1 h-2 w-2 bg-primary rounded-full animate-glow" />
              </div>

              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="text-right hidden md:block">
                  <div className="text-sm font-black text-white">{user.name}</div>
                  <div className="text-[10px] font-black text-primary uppercase tracking-widest">{user.role}</div>
                </div>
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary to-secondary p-[2px] transition-transform group-hover:scale-105 group-active:scale-95">
                  <div className="h-full w-full rounded-[14px] bg-slate-950 grid place-items-center font-black text-xl text-white">
                    {(user.name || 'U')[0]}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content Container */}
        <div className="p-6 md:p-10 lg:p-14 max-w-[1400px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};
