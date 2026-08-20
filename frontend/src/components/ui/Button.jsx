import { motion } from 'framer-motion';

export const Button = ({
  children,
  variant = 'primary',
  className = '',
  loading = false,
  icon: IconComponent,
  ...props
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-violet-500 to-cyan-400 text-white shadow-lg shadow-violet-500/20',
    secondary: 'bg-white/10 text-white hover:bg-white/20',
    ghost: 'bg-transparent text-slate-400 hover:text-white hover:bg-white/5',
    danger: 'bg-rose-500/10 text-rose-300 hover:bg-rose-500/20',
    white: 'bg-white text-slate-950 hover:bg-slate-100',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      disabled={loading}
      className={`px-6 py-3 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    >
      {loading ? (
        <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        <>
          {children}
          {IconComponent}
        </>
      )}
    </motion.button>
  );
};
