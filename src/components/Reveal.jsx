import { motion } from 'framer-motion';

export default function Reveal({ children, className = '', delay = 0, mount = false }) {
  const motionProps = mount
    ? {
        initial: { opacity: 0, y: 28, filter: 'blur(8px)' },
        animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
      }
    : {
        initial: { opacity: 0, y: 32, filter: 'blur(8px)' },
        whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
        viewport: { once: true, margin: '-50px' },
      };

  return (
    <motion.div
      className={className}
      {...motionProps}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
