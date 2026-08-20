import React from 'react';
import { motion } from 'framer-motion';

export const PageHeader = ({ title, subtitle, action }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 relative">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      >
        <h1 className="font-[Space_Grotesk] text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">
          {title}
        </h1>
        {subtitle && (
          <p className="text-slate-500 text-lg md:text-xl mt-6 max-w-3xl font-medium leading-relaxed italic border-l-2 border-primary/20 pl-6">
            {subtitle}
          </p>
        )}
      </motion.div>

      {action && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="shrink-0"
        >
          {action}
        </motion.div>
      )}
    </div>
  );
};
