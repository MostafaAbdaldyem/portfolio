import { motion } from 'framer-motion';
import { useRouter } from '../router/Router';

const ease = [0.16, 1, 0.3, 1];

export default function PageTransition({ children, className = '' }) {
  const { direction } = useRouter();
  const x = direction >= 0 ? 48 : -48;

  return (
    <motion.div
      className={`page ${className}`.trim()}
      initial={{ opacity: 0, filter: 'blur(14px)', x, scale: 1.02 }}
      animate={{ opacity: 1, filter: 'blur(0px)', x: 0, scale: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)', x: -x * 0.6, scale: 0.98 }}
      transition={{ duration: 0.55, ease }}
    >
      {children}
    </motion.div>
  );
}
