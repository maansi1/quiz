import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, BookOpen, Clock3, ArrowRight, Filter, Star, Trophy, Users, Zap } from 'lucide-react';
import { api } from '../lib/api';
import { PageHeader } from '../components/layout/PageHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export const QuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedDifficulty, setSelectedDifficulty] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const qRes = await api.get('/quizzes');
        setQuizzes(qRes.data);
      } catch (err) {
        console.error('Failed to fetch quizzes:', err);
      }

      try {
        const cRes = await api.get('/categories');
        setCategories(cRes.data);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const filteredQuizzes = quizzes.filter(q =>
    (q.title + q.description).toLowerCase().includes(search.toLowerCase()) &&
    (selectedCategory === 'ALL' || q.category?.id.toString() === selectedCategory) &&
    (selectedDifficulty === 'ALL' || q.difficulty === selectedDifficulty)
  );

  return (
    <div className="space-y-12">
      <PageHeader
        title={<>The <span className="gradient-text italic">Discovery Hub.</span></>}
        subtitle="Access our repository of premium assessments and prove your mastery."
      />

      {/* Discovery Controls */}
      <div className="space-y-8">
        <div className="flex flex-col xl:flex-row gap-6">
          <div className="relative flex-1 group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={24} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by topic, skill, or assessment title..."
              className="field pl-16 py-5 text-xl font-medium placeholder:text-slate-600"
            />
          </div>
          <div className="flex flex-wrap gap-4">
             <div className="relative">
                <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="field pl-12 pr-10 appearance-none bg-slate-900 cursor-pointer h-full font-bold uppercase text-xs tracking-widest"
                >
                  <option value="ALL">All Levels</option>
                  <option value="BEGINNER">Beginner</option>
                  <option value="INTERMEDIATE">Intermediate</option>
                  <option value="ADVANCED">Advanced</option>
                  <option value="EXPERT">Expert</option>
                </select>
             </div>
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap gap-3 overflow-x-auto pb-4 scrollbar-hide">
          <CategoryChip
            label="All Subjects"
            active={selectedCategory === 'ALL'}
            onClick={() => setSelectedCategory('ALL')}
          />
          {categories.map(cat => (
            <CategoryChip
              key={cat.id}
              label={cat.name}
              active={selectedCategory === cat.id.toString()}
              onClick={() => setSelectedCategory(cat.id.toString())}
            />
          ))}
        </div>
      </div>

      {/* Quizzes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        <AnimatePresence mode="popLayout">
          {filteredQuizzes.map((quiz, i) => (
            <motion.div
              key={quiz.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <GlassCard className="h-full flex flex-col p-8 group relative overflow-hidden" hover={true}>
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] -mr-16 -mt-16 group-hover:bg-primary/20 transition-all duration-500" />

                <div className="flex justify-between items-start mb-8">
                  <Badge variant={
                    quiz.difficulty === 'BEGINNER' ? 'emerald' :
                    quiz.difficulty === 'INTERMEDIATE' ? 'cyan' :
                    quiz.difficulty === 'ADVANCED' ? 'amber' : 'rose'
                  }>
                    {quiz.difficulty}
                  </Badge>
                  <div className="flex items-center gap-1.5 text-amber-400 font-black text-xs">
                    <Star size={14} fill="currentColor" /> 4.9
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-2xl font-black font-[Space_Grotesk] mb-3 group-hover:text-primary transition-colors leading-tight">
                    {quiz.title}
                  </h3>
                  <p className="text-slate-400 font-medium text-sm line-clamp-3 leading-relaxed">
                    {quiz.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-10">
                   <div className="p-3 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
                     <Clock3 size={16} className="text-slate-500" />
                     <span className="text-xs font-bold text-slate-300">{quiz.durationMinutes}m</span>
                   </div>
                   <div className="p-3 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
                     <Users size={16} className="text-slate-500" />
                     <span className="text-xs font-bold text-slate-300">1.2k+</span>
                   </div>
                </div>

                <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1">XP Reward</span>
                    <span className="text-sm font-black text-white italic">+500 XP</span>
                  </div>

                  <Link to={`/quiz/${quiz.id}`}>
                    <Button variant="primary" className="px-6 py-2.5 text-xs uppercase tracking-widest shadow-none">
                      Engage <ArrowRight size={16} />
                    </Button>
                  </Link>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {!loading && filteredQuizzes.length === 0 && (
        <div className="text-center py-40 glass-morphism rounded-[3rem] border-dashed border-white/10">
          <div className="h-20 w-20 rounded-full bg-white/5 grid place-items-center mx-auto mb-8">
            <Zap size={40} className="text-slate-600" />
          </div>
          <div className="text-slate-500 text-2xl font-black font-[Space_Grotesk] italic">Zero subjects detected.</div>
          <p className="text-slate-600 mt-3 font-medium text-lg">Try recalibrating your filters or search parameters.</p>
          <Button
            variant="ghost"
            className="mt-10 px-8"
            onClick={() => {setSearch(''); setSelectedCategory('ALL'); setSelectedDifficulty('ALL');}}
          >
            Clear All Filters
          </Button>
        </div>
      )}
    </div>
  );
};

const CategoryChip = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all whitespace-nowrap border ${
      active
      ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105'
      : 'bg-white/5 text-slate-500 border-white/5 hover:bg-white/10 hover:text-white'
    }`}
  >
    {label}
  </button>
);
