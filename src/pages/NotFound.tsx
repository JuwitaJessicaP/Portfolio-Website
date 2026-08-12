import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';

const funMessages = [
  "This investment didn't pay off!",
  "Portfolio not found... the web kind, not the finance kind!",
  "Wrong account number!",
  "This page has been liquidated.",
  "Oops! The balance sheet doesn't add up here.",
  "404: Returns not found.",
  "This asset has been written off!",
  "Looks like this page filed for bankruptcy.",
];

const elegantEase = [0.25, 0.46, 0.45, 0.94];

const NotFound = () => {
  const [message] = useState(
    () => funMessages[Math.floor(Math.random() * funMessages.length)]
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      <Navbar />

      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-lavender/10 rounded-full blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-rose/10 rounded-full blur-3xl"
          animate={{ x: [0, -20, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/2 left-2/3 w-40 h-40 bg-accent/15 rounded-full blur-2xl"
          animate={{ x: [0, 15, 0], y: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Content */}
      <div className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center">
        {/* Bouncing sparkle */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-8"
        >
          <Sparkles className="text-lavender" size={48} />
        </motion.div>

        {/* 404 number */}
        <motion.h1
          className="font-display text-[8rem] md:text-[12rem] font-bold leading-none bg-gradient-accent bg-clip-text text-transparent"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: elegantEase }}
        >
          404
        </motion.h1>

        {/* Fun message */}
        <motion.p
          className="font-display text-2xl md:text-3xl font-semibold text-foreground mt-4 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: elegantEase }}
        >
          {message}
        </motion.p>

        <motion.p
          className="text-lg text-muted-foreground mb-10 max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: elegantEase }}
        >
          The page you're looking for doesn't exist or has been moved.
        </motion.p>

        {/* Back to home button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: elegantEase }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-accent text-white font-medium rounded-full shadow-elegant hover:shadow-glow transition-all duration-300 transform hover:scale-105"
          >
            <Home size={18} />
            Back to Home
          </Link>
        </motion.div>

        {/* Subtle error code */}
        <motion.p
          className="absolute bottom-8 text-xs text-muted-foreground/40 font-body"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          Error 404 &mdash; Page Not Found
        </motion.p>
      </div>
    </div>
  );
};

export default NotFound;
