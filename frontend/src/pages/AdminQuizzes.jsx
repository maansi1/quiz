import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Search, Filter, BookOpen, Clock3, Trophy,
  ArrowRight, MoreVertical, Edit2, Trash2, Globe, EyeOff, LayoutGrid,
  ChevronRight, ChevronLeft, Shield, Sparkles, AlertCircle
} from 'lucide-react';
import { api } from '../lib/api';
import { PageHeader } from '../components/layout/PageHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export const AdminQuizzes = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [showQuestionsModal, setShowQuestionsModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [categoryForm, setCategoryForm] = useState({ name: '', description: '' });
  const [questionForm, setQuestionForm] = useState({
    questionText: '', marks: 1, explanation: '', options: [
      { optionText: '', correct: true },
      { optionText: '', correct: false },
      { optionText: '', correct: false },
      { optionText: '', correct: false }
    ]
  });
  const [form, setForm] = useState({
    title: '', description: '', durationMinutes: 20,
    passingScore: 60, maxAttempts: 1, difficulty: 'BEGINNER', category: ''
  });

  const load = async () => {
    try {
      const [q, c] = await Promise.all([api.get('/admin/quizzes'), api.get('/categories')]);
      setQuizzes(q.data);
      setCategories(c.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/quizzes', {
        ...form,
        category: { id: Number(form.category) }
      });
      setShowModal(false);
      setStep(1);
      await load();
      // Automatically open question management for the new quiz
      manageQuestions(res.data);
    } catch (e) {
      alert('Architectural Error: Ensure subject category is correctly mapped.');
    }
  };

  const togglePublish = async (id) => {
    await api.patch(`/quizzes/${id}/publish`);
    load();
  };

  const manageQuestions = async (quiz) => {
    setActiveQuiz(quiz);
    const res = await api.get(`/quizzes/${quiz.id}/questions`);
    setQuestions(res.data);
    setShowQuestionsModal(true);
  };

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    await api.post(`/quizzes/${activeQuiz.id}/questions`, questionForm);
    setQuestionForm({
      questionText: '', marks: 1, explanation: '', options: [
        { optionText: '', correct: true },
        { optionText: '', correct: false },
        { optionText: '', correct: false },
        { optionText: '', correct: false }
      ]
    });
    setShowQuestionForm(false);
    manageQuestions(activeQuiz);
  };

  const deleteQuestion = async (id) => {
    await api.delete(`/quizzes/questions/${id}`);
    manageQuestions(activeQuiz);
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    await api.post('/categories', categoryForm);
    setCategoryForm({ name: '', description: '' });
    load();
  };

  const deleteCategory = async (id) => {
    if (window.confirm('Delete category? This might affect existing quizzes.')) {
      await api.delete(`/categories/${id}`);
      load();
    }
  };

  return (
    <div className="space-y-12">
      <PageHeader
        title={<>Content <span className="gradient-text italic">Architect.</span></>}
        subtitle="Design and deploy high-impact cognitive assessments for your learners."
        action={
          <div className="flex gap-4">
             <Button onClick={() => setShowCategoryModal(true)} variant="secondary" className="px-6 py-3 text-xs uppercase tracking-widest font-black border-white/5">
               <LayoutGrid size={16} /> Subjects
             </Button>
             <Button onClick={() => setShowModal(true)} className="px-8 py-3 text-xs uppercase tracking-widest font-black shadow-xl">
               <Plus size={18} /> New Challenge
             </Button>
          </div>
        }
      />

      <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-10">
         <div className="relative group w-full max-w-xl">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={22} />
            <input placeholder="Search architectural blueprints..." className="field pl-16 py-4 text-lg font-medium" />
         </div>
         <div className="flex gap-4 w-full md:w-auto">
            <select className="field py-3.5 text-xs font-black uppercase tracking-widest cursor-pointer md:w-48">
               <option>All Status</option>
               <option>Published</option>
               <option>Draft</option>
            </select>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        {quizzes.map((quiz) => (
          <GlassCard key={quiz.id} className="p-8 flex flex-col group relative overflow-hidden border-white/5 hover:border-primary/30 transition-all duration-500">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] -mr-16 -mt-16 group-hover:bg-primary/10 transition-all" />

            <div className="flex justify-between items-start mb-8 relative z-10">
              <Badge variant={quiz.status === 'PUBLISHED' ? 'emerald' : 'default'} className="px-3">
                {quiz.status}
              </Badge>
              <div className="flex gap-1">
                <button className="p-2.5 rounded-xl bg-white/5 text-slate-500 hover:text-white hover:bg-white/10 transition-all">
                  <Edit2 size={16} />
                </button>
                <button className="p-2.5 rounded-xl bg-white/5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <div className="mb-10 relative z-10">
              <h3 className="text-2xl font-black font-[Space_Grotesk] mb-2 group-hover:text-primary transition-colors">{quiz.title}</h3>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{quiz.category?.name}</span>
                <div className="h-1 w-1 rounded-full bg-slate-700" />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{quiz.difficulty}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-10 relative z-10">
               <div className="flex items-center gap-3 text-xs font-bold text-slate-400 bg-white/[0.02] p-3 rounded-2xl border border-white/5">
                  <Clock3 size={14} className="text-slate-600" /> {quiz.durationMinutes}m
               </div>
               <div className="flex items-center gap-3 text-xs font-bold text-slate-400 bg-white/[0.02] p-3 rounded-2xl border border-white/5">
                  <Trophy size={14} className="text-slate-600" /> {quiz.passingScore}%
               </div>
            </div>

            <div className="mt-auto pt-8 border-t border-white/5 flex flex-col gap-4 relative z-10">
              <div className="flex gap-4">
                <Button
                  onClick={() => togglePublish(quiz.id)}
                  variant={quiz.status === 'PUBLISHED' ? 'secondary' : 'primary'}
                  className="flex-1 py-3 text-[10px] font-black uppercase tracking-widest shadow-none"
                >
                  {quiz.status === 'PUBLISHED' ? <><EyeOff size={14} /> UNPUBLISH</> : <><Globe size={14} /> DEPLOY</>}
                </Button>
                <Button onClick={() => manageQuestions(quiz)} variant="ghost" className="px-4 py-3 bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-widest">
                  <BookOpen size={16} /> QUESTIONS
                </Button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Create Quiz Wizard Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] grid place-items-center p-6 bg-black/80 backdrop-blur-xl">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="w-full max-w-3xl glass p-1 rounded-[3rem] relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

              <div className="p-10 md:p-14">
                <button onClick={() => setShowModal(false)} className="absolute top-8 right-8 p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-400 transition-all">
                  <Plus className="rotate-45" size={24} />
                </button>

                <div className="flex items-center gap-6 mb-12">
                   <div className="h-16 w-16 rounded-[1.5rem] bg-primary/20 text-primary grid place-items-center">
                      <Sparkles size={32} />
                   </div>
                   <div>
                      <h2 className="text-4xl font-black font-[Space_Grotesk] tracking-tight text-white">Draft Blueprint.</h2>
                      <div className="flex items-center gap-3 mt-1">
                         <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${step >= 1 ? 'text-primary' : 'text-slate-600'}`}>IDENTITIES</span>
                         <ChevronRight size={10} className="text-slate-700" />
                         <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${step >= 2 ? 'text-primary' : 'text-slate-600'}`}>LOGISTICS</span>
                      </div>
                   </div>
                </div>

                <form onSubmit={handleCreate} className="space-y-8">
                  {step === 1 ? (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                      <div className="space-y-2">
                        <label className="field-label">Challenge Identity</label>
                        <input required value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="e.g. Advanced Cryptographic Protocols" className="field py-4 text-lg" />
                      </div>
                      <div className="space-y-2">
                        <label className="field-label">Abstract Objectives</label>
                        <textarea required value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Define the learning trajectory..." className="field h-40" />
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="field-label">Subject Classification</label>
                          <select required value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="field cursor-pointer">
                            <option value="">Select Domain</option>
                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="field-label">Complexity Tier</label>
                          <select value={form.difficulty} onChange={e => setForm({...form, difficulty: e.target.value})} className="field cursor-pointer font-black text-[10px] uppercase tracking-widest">
                            <option>BEGINNER</option>
                            <option>INTERMEDIATE</option>
                            <option>ADVANCED</option>
                            <option>EXPERT</option>
                          </select>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-8">
                         <div className="space-y-2">
                           <label className="field-label">Temporal Window (MIN)</label>
                           <div className="relative">
                             <Clock3 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                             <input type="number" value={form.durationMinutes} onChange={e => setForm({...form, durationMinutes: Number(e.target.value)})} className="field pl-12" />
                           </div>
                         </div>
                         <div className="space-y-2">
                           <label className="field-label">Pass Threshold (%)</label>
                           <div className="relative">
                             <Trophy className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                             <input type="number" value={form.passingScore} onChange={e => setForm({...form, passingScore: Number(e.target.value)})} className="field pl-12" />
                           </div>
                         </div>
                         <div className="space-y-2">
                           <label className="field-label">Max Attempt Allotment</label>
                           <div className="relative">
                             <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                             <input type="number" value={form.maxAttempts} onChange={e => setForm({...form, maxAttempts: Number(e.target.value)})} className="field pl-12" />
                           </div>
                         </div>
                      </div>

                      <div className="p-8 rounded-[2rem] bg-primary/5 border border-primary/10 flex gap-6 items-start">
                         <AlertCircle className="text-primary shrink-0" size={24} />
                         <p className="text-slate-400 text-sm font-medium leading-relaxed">
                           Assessments are created as <b className="text-white">DRAFTS</b> by default. You must manually initiate deployment from the dashboard after validating content integrity.
                         </p>
                      </div>
                    </motion.div>
                  )}

                  <div className="flex gap-4 pt-6">
                    {step === 1 ? (
                      <Button type="button" onClick={() => setStep(2)} variant="white" className="flex-1 py-4 uppercase tracking-widest font-black">
                        PROCEED TO LOGISTICS <ChevronRight size={18} />
                      </Button>
                    ) : (
                      <>
                        <Button type="button" onClick={() => setStep(1)} variant="secondary" className="px-10 py-4 uppercase tracking-widest font-black">
                          <ChevronLeft size={18} /> BACK
                        </Button>
                        <Button variant="primary" className="flex-1 py-4 uppercase tracking-widest font-black shadow-primary/20">
                          INITIALIZE BLUEPRINT
                        </Button>
                      </>
                    )}
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Category Management Modal */}
      <AnimatePresence>
        {showCategoryModal && (
          <div className="fixed inset-0 z-[100] grid place-items-center p-6 bg-black/80 backdrop-blur-xl">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-2xl glass rounded-[3rem] p-10 relative"
            >
               <button onClick={() => setShowCategoryModal(false)} className="absolute top-8 right-8 p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-400">
                  <Plus className="rotate-45" size={24} />
               </button>
               <h2 className="text-3xl font-black font-[Space_Grotesk] mb-8 uppercase tracking-tighter">Subject Domains</h2>

               <form onSubmit={handleAddCategory} className="flex gap-4 mb-10">
                  <div className="flex-1">
                    <input required value={categoryForm.name} onChange={e => setCategoryForm({...categoryForm, name: e.target.value})} placeholder="New subject name..." className="field" />
                  </div>
                  <Button variant="primary" className="px-8 font-black text-xs uppercase tracking-widest">Add Domain</Button>
               </form>

               <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-2 scrollbar-hide">
                  {categories.map(c => (
                    <div key={c.id} className="p-5 rounded-[1.5rem] bg-white/5 border border-white/5 flex items-center justify-between group">
                       <span className="font-bold text-white uppercase tracking-wider">{c.name}</span>
                       <button onClick={() => deleteCategory(c.id)} className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                          <Trash2 size={16} />
                       </button>
                    </div>
                  ))}
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Questions Management Modal */}
      <AnimatePresence>
        {showQuestionsModal && (
          <div className="fixed inset-0 z-[100] grid place-items-center p-6 bg-black/80 backdrop-blur-xl">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-4xl glass max-h-[90vh] overflow-hidden flex flex-col rounded-[3rem] relative"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary" />
              <div className="p-8 md:p-12 overflow-y-auto">
                <button onClick={() => setShowQuestionsModal(false)} className="absolute top-8 right-8 p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-400">
                  <Plus className="rotate-45" size={24} />
                </button>

                <div className="mb-10">
                  <Badge variant="primary" className="mb-4">ARCHITECT MODE</Badge>
                  <h2 className="text-4xl font-black font-[Space_Grotesk] tracking-tight">{activeQuiz?.title}</h2>
                  <p className="text-slate-500 mt-2">Manage question sequence and precision data.</p>
                </div>

                {!showQuestionForm ? (
                  <div className="space-y-6">
                    <Button onClick={() => setShowQuestionForm(true)} className="w-full py-4 uppercase tracking-widest text-xs font-black">
                      <Plus size={18} /> Add Question Unit
                    </Button>

                    <div className="space-y-4">
                      {questions.map((q, i) => (
                        <div key={q.id} className="p-6 rounded-3xl bg-white/5 border border-white/5 flex items-start justify-between group">
                          <div>
                            <div className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2">UNIT {i + 1}</div>
                            <div className="text-lg font-bold text-white mb-4 leading-relaxed">{q.questionText}</div>
                            <div className="flex gap-4">
                              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{q.options.length} Options</span>
                              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{q.marks} Marks</span>
                            </div>
                          </div>
                          <button onClick={() => deleteQuestion(q.id)} className="p-3 rounded-xl bg-rose-500/10 text-rose-400 opacity-0 group-hover:opacity-100 transition-all">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleAddQuestion} className="space-y-6">
                    <div className="space-y-2">
                      <label className="field-label">Question Intelligence</label>
                      <textarea required value={questionForm.questionText} onChange={e => setQuestionForm({...questionForm, questionText: e.target.value})} className="field h-32" placeholder="Input core question data..." />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      {questionForm.options.map((opt, i) => (
                        <div key={i} className="space-y-2">
                          <label className="field-label">Option {String.fromCharCode(65+i)} {i === 0 && <span className="text-emerald-400">(CORRECT)</span>}</label>
                          <input required value={opt.optionText} onChange={e => {
                            const opts = [...questionForm.options];
                            opts[i].optionText = e.target.value;
                            setQuestionForm({...questionForm, options: opts});
                          }} className="field" placeholder={`Target output ${String.fromCharCode(65+i)}`} />
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <label className="field-label">Instructional Explanation</label>
                      <textarea value={questionForm.explanation} onChange={e => setQuestionForm({...questionForm, explanation: e.target.value})} className="field h-24" placeholder="Rationale for correct identification..." />
                    </div>

                    <div className="flex gap-4 pt-4">
                      <Button variant="primary" className="flex-1 py-4 uppercase tracking-widest font-black">SAVE UNIT</Button>
                      <Button type="button" onClick={() => setShowQuestionForm(false)} variant="secondary" className="px-10">CANCEL</Button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
