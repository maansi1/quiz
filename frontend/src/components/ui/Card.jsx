import { motion } from 'framer-motion';

export const Card = ({ children, className = '', hover = false }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.01 } : {}}
      className={`glass rounded-[2rem] overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
};
