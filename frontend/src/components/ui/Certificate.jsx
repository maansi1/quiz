import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Trophy, Download, X, Star, Calendar } from 'lucide-react';
import { Button } from './Button';

export const Certificate = ({ user, quiz, score, date, onClose }) => {
  const certId = `QN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  return (
    <div className="fixed inset-0 z-[200] grid place-items-center p-4 bg-slate-950/90 backdrop-blur-2xl overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-4xl bg-white text-slate-950 rounded-none shadow-2xl relative p-1"
      >
        {/* Certificate Border Design */}
        <div className="border-[16px] border-double border-slate-950 p-12 md:p-20 relative overflow-hidden">
          {/* Decorative Corner Ornaments */}
          <div className="absolute top-8 left-8 text-slate-200"><Star size={40} fill="currentColor" /></div>
          <div className="absolute top-8 right-8 text-slate-200"><Star size={40} fill="currentColor" /></div>
          <div className="absolute bottom-8 left-8 text-slate-200"><Star size={40} fill="currentColor" /></div>
          <div className="absolute bottom-8 right-8 text-slate-200"><Star size={40} fill="currentColor" /></div>

          {/* Watermark Background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none rotate-[-30deg]">
            <ShieldCheck size={600} />
          </div>

          <div className="relative z-10 text-center flex flex-col items-center">
            <div className="mb-10 text-slate-400">
               <ShieldCheck size={64} className="text-slate-950" />
            </div>

            <h1 className="text-sm font-black uppercase tracking-[0.6em] text-slate-500 mb-6">
              Certificate of Excellence
            </h1>

            <p className="text-lg font-medium text-slate-600 mb-10 italic">
              This elite credential is hereby awarded to
            </p>

            <h2 className="text-5xl md:text-7xl font-black font-[Space_Grotesk] text-slate-950 mb-10 tracking-tight border-b-4 border-slate-950 pb-4 px-10">
              {user.name}
            </h2>

            <p className="text-xl font-medium text-slate-700 max-w-2xl leading-relaxed mb-12">
              For achieving an exceptional proficiency rating of <b className="text-slate-950 text-2xl">{Math.round(score)}%</b> in the
              <br />
              <span className="text-2xl font-black uppercase tracking-wider text-slate-900 mt-2 block">{quiz.title}</span>
              <br />
              assessment within the QuizNova Elite Ecosystem.
            </p>

            <div className="grid grid-cols-2 gap-20 mt-10 w-full max-w-2xl">
              <div className="border-t-2 border-slate-300 pt-4 text-center">
                 <div className="text-sm font-black uppercase tracking-widest text-slate-950">System Sovereign</div>
                 <div className="text-[10px] text-slate-500 font-bold uppercase mt-1">QuizNova Infrastructure</div>
              </div>
              <div className="border-t-2 border-slate-300 pt-4 text-center">
                 <div className="text-sm font-black font-mono text-slate-900">{date}</div>
                 <div className="text-[10px] text-slate-500 font-bold uppercase mt-1">Validation Date</div>
              </div>
            </div>

            <div className="mt-16 flex flex-col items-center">
               <div className="text-[10px] font-black font-mono text-slate-400 uppercase tracking-widest">Verification ID: {certId}</div>
               <div className="h-10 w-px bg-slate-200 mt-4" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons (Not part of certificate print) */}
      <div className="fixed bottom-10 left-0 right-0 flex justify-center gap-4 z-[210]">
         <Button variant="white" onClick={() => window.print()} className="px-10 py-4 shadow-2xl">
            <Download size={20} /> Download PDF
         </Button>
         <Button variant="secondary" onClick={onClose} className="px-10 py-4 bg-slate-900/50 backdrop-blur-xl border-white/10">
            <X size={20} /> Close Preview
         </Button>
      </div>
    </div>
  );
};
