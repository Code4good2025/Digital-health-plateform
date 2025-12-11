// Animation utilities for dashboard transitions and microinteractions
export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeInOut' }
  }
};

export const slideInVariants = (direction = 'left') => {
  const directionConfig = {
    left: { x: -50 },
    right: { x: 50 },
    top: { y: -50 },
    bottom: { y: 50 }
  };

  return {
    hidden: { opacity: 0, ...directionConfig[direction] },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };
};

export const scaleUpVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: 'backOut' }
  }
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

export const pulseVariants = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.05, 1],
    transition: { duration: 2, repeat: Infinity }
  }
};

export const shimmerVariants = {
  initial: { backgroundPosition: '200% center' },
  animate: {
    backgroundPosition: ['-200% center', '200% center'],
    transition: { duration: 2, repeat: Infinity }
  }
};

export const hoverGlowEffect = {
  initial: { boxShadow: '0 0 0 rgba(29, 185, 84, 0)' },
  hover: {
    boxShadow: [
      '0 0 5px rgba(13, 148, 136, 0.3)',
      '0 0 20px rgba(29, 185, 84, 0.4)',
      '0 0 5px rgba(13, 148, 136, 0.3)'
    ]
  }
};

export const loadingBarVariants = {
  initial: { width: '0%' },
  animate: {
    width: '100%',
    transition: { duration: 1.5, ease: 'easeInOut' }
  }
};

// GSAP animation functions
export const animateStatsCardGSAP = (cardElement) => {
  if (typeof window !== 'undefined' && window.gsap) {
    window.gsap.fromTo(
      cardElement,
      { opacity: 0, y: 20, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out' }
    );
  }
};

export const animateHoverGlow = (element, color = '#1db954') => {
  if (typeof window !== 'undefined' && window.gsap) {
    window.gsap.to(element, {
      boxShadow: `0 0 20px ${color}, 0 0 40px ${color}40`,
      duration: 0.3,
      overwrite: 'auto'
    });
  }
};

export const removeHoverGlow = (element) => {
  if (typeof window !== 'undefined' && window.gsap) {
    window.gsap.to(element, {
      boxShadow: '0 0 0 rgba(0,0,0,0)',
      duration: 0.3,
      overwrite: 'auto'
    });
  }
};

// Loading animation
export const startLoadingAnimation = (element) => {
  if (typeof window !== 'undefined' && window.gsap) {
    window.gsap.to(element, {
      opacity: [0.5, 1, 0.5],
      repeat: -1,
      duration: 1.5
    });
  }
};

export const stopLoadingAnimation = (element) => {
  if (typeof window !== 'undefined' && window.gsap) {
    window.gsap.to(element, { opacity: 1, duration: 0.3 });
  }
};

// Page transition helper
export const pageTransitionDelay = 300; // ms

export const transitionPages = (callback) => {
  setTimeout(callback, pageTransitionDelay);
};

// Smooth scroll
export const smoothScroll = (elementId) => {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};
