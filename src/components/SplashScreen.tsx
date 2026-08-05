import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import RotatingRole from './RotatingRole';

interface SplashScreenProps {
  duration?: number; // Duration (in ms) for progress to reach 100%
}

const SplashScreen: React.FC<SplashScreenProps> = ({ duration = 2000 }) => {
  const [progress, setProgress] = useState(0);
  const [showSplash, setShowSplash] = useState(true);
  const [dots, setDots] = useState('');

  // Increment progress until reaching 100%
  useEffect(() => {
    const interval = 30;
    const increment = (interval / duration) * 100;
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, interval);
    return () => clearInterval(timer);
  }, [duration]);

  // Animated dots
  useEffect(() => {
    const dotInterval = setInterval(() => {
      setDots((prev) => {
        if (prev === '...') return '';
        return prev + '.';
      });
    }, 500);
    return () => clearInterval(dotInterval);
  }, []);

  // Hide splash screen after progress reaches 100%
  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => setShowSplash(false), 300);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  return (
    <AnimatePresence>
      {showSplash && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-white"
        >
          <div className="flex flex-col items-center gap-6 md:gap-8">
            {/* Logo/Name with animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center"
            >
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#0f0f0f] mb-2 tracking-tight">
                Reza Arya Wijaya
              </h1>
              <p className="text-base md:text-lg lg:text-xl text-[#a4a7ae] font-medium">
                <RotatingRole />
              </p>
            </motion.div>

            {/* Progress Bar with glow effect */}
            <div className="w-64 md:w-80 lg:w-96 h-1.5 bg-[#f5f5f5] rounded-full overflow-hidden shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-[#e37125] to-[#f58a4a] rounded-full shadow-lg"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                style={{
                  boxShadow: progress > 0 ? '0 0 10px rgba(227, 113, 37, 0.5)' : 'none'
                }}
              />
            </div>

            {/* Loading Text with animated dots */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-sm md:text-base text-[#717680] font-medium"
            >
              Loading portfolio{dots}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
