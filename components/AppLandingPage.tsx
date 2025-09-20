import React from 'react';
import { APP_NAME, APP_TAGLINE } from '../constants';
import { motion } from 'framer-motion';

const AppLandingPage: React.FC<{ onEnter: () => void }> = ({ onEnter }) => {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-bunker-950 text-white overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="text-center"
      >
        <motion.h1 
          className="text-6xl md:text-8xl font-bold tracking-tighter"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {APP_NAME}
        </motion.h1>
        <motion.p 
          className="text-lg md:text-xl text-bunker-400 mt-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {APP_TAGLINE}
        </motion.p>
        <motion.button
          onClick={onEnter}
          className="mt-12 px-8 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.8 }}
        >
          Start Building
        </motion.button>
      </motion.div>
    </div>
  );
};

export default AppLandingPage;
