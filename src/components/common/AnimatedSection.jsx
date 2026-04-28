import { motion } from 'framer-motion';
import { animationMap } from '../../utils/animations';

const defaultViewport = { once: true, amount: 0.2 };

export default function AnimatedSection({ animation = 'fadeUp', children, className = '' }) {
  const variant = animationMap[animation] || animationMap.fadeUp;

  return (
    <motion.div
      className={className}
      initial={variant.initial}
      whileInView={variant.animate}
      viewport={defaultViewport}
      transition={variant.transition}
    >
      {children}
    </motion.div>
  );
}
