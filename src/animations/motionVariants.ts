export const motionVariants = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.5 }
  },
  slideUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  },
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  },
  terminal: {
    initial: { scale: 0.9, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.9, opacity: 0 },
    transition: { type: "spring", damping: 25, stiffness: 300 }
  },
  glitch: {
    initial: { x: 0, skewX: 0 },
    animate: {
      x: [-2, 2, -2, 2, 0],
      skewX: [-1, 1, -1, 1, 0],
      transition: {
        duration: 0.2,
        repeat: 0
      }
    }
  }
};
