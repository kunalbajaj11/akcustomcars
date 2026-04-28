/**
 * Reusable Framer Motion animation variants for premium UI.
 * Duration 0.6–0.9s, easeOut.
 */

const transition = {
  duration: 0.75,
  ease: 'easeOut',
};

export const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition,
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition,
};

export const slideLeft = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  transition,
};

export const slideRight = {
  initial: { opacity: 0, x: -40 },
  animate: { opacity: 1, x: 0 },
  transition,
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  transition,
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.15,
      staggerDirection: 1,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.7,
    ease: 'easeOut',
  },
};

export const animationMap = {
  fadeUp,
  fadeIn,
  slideLeft,
  slideRight,
  scaleIn,
  staggerContainer,
  staggerItem,
};
