import React from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

export const ShinyText = ({ text, disabled = false, speed = 3, className = '' }) => {
  const animationDuration = `${speed}s`;
  
  return (
    <div
      className={`text-[#b5b5b5a4] bg-clip-text inline-block ${disabled ? '' : 'animate-shine'} ${className}`}
      style={{
        backgroundImage: 'linear-gradient(120deg, rgba(255, 255, 255, 0) 40%, rgba(255, 255, 255, 0.8) 50%, rgba(255, 255, 255, 0) 60%)',
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        animationDuration: animationDuration,
      }}
    >
      {text}
    </div>
  );
};

export const SplitText = ({ text, className = '', delay = 100, animationFrom = { opacity: 0, transform: 'translate3d(0,40px,0)' }, animationTo = { opacity: 1, transform: 'translate3d(0,0,0)' }, easing = [0.22, 1, 0.36, 1], threshold = 0.1, rootMargin = '-100px' }) => {
  const words = text.split(' ').map(word => word.split(''));
  
  return (
    <p className={`inline-block ${className}`}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap">
          {word.map((letter, letterIndex) => {
            const index = words.slice(0, wordIndex).reduce((acc, w) => acc + w.length, 0) + letterIndex;
            return (
              <motion.span
                key={letterIndex}
                initial={animationFrom}
                animate={animationTo}
                transition={{ delay: index * (delay / 1000), ease: easing, duration: 0.8 }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            );
          })}
          <span className="inline-block">&nbsp;</span>
        </span>
      ))}
    </p>
  );
};

export const SplashCursor = () => {
    // Placeholder for a splash cursor, just a decorative blur following mouse in a real react-bits setup.
    return null;
}
