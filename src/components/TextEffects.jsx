import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';

export const DecryptedText = ({ text, delay = 0, speed = 50, className = '', style = {} }) => {
  const [displayText, setDisplayText] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    let timeout;
    let interval;
    
    timeout = setTimeout(() => {
      setIsAnimating(true);
      let iteration = 0;
      
      interval = setInterval(() => {
        setDisplayText(
          text.split('')
            .map((char, index) => {
              if (index < iteration) {
                return text[index];
              }
              return characters[Math.floor(Math.random() * characters.length)];
            })
            .join('')
        );
        
        if (iteration >= text.length) {
          clearInterval(interval);
          setIsAnimating(false);
        }
        
        iteration += 1 / 3; // Controls how fast it reveals true characters
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, delay, speed]);

  return (
    <span className={className} style={style}>
      {displayText}
    </span>
  );
};

export const BlurText = ({ text, delay = 0, className = '', style = {} }) => {
  const words = text.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: delay * 0.001 }
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      filter: 'blur(20px)',
      y: 20,
    },
  };

  return (
    <motion.div
      style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.25em', ...style }}
      className={className}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, index) => (
        <motion.span variants={child} key={index}>
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};
