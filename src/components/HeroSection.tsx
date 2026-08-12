import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const elegantEase = [0.25, 0.46, 0.45, 0.94];

const HeroSection = () => {
  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    targetId: string
  ) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const { pathname, search } = window.location;
    window.history.replaceState(null, '', pathname + search);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-lavender/10 rounded-full blur-3xl"
          animate={{ x: [0, 20, 0], y: [0, -15, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 bg-rose/10 rounded-full blur-3xl"
          animate={{ x: [0, -15, 0], y: [0, 20, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/2 left-1/3 w-24 h-24 bg-accent/10 rounded-full blur-2xl"
          animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Content */}
      <div className="relative max-w-4xl mx-auto text-center px-6">
        <motion.p
          className="font-body text-sm uppercase tracking-[0.3em] text-lavender mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: elegantEase }}
        >
          Welcome to my corner
        </motion.p>

        <motion.h1
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: elegantEase }}
        >
          Jessica{' '}
          <span className="bg-gradient-accent bg-clip-text text-transparent italic">
            Pangestu
          </span>
        </motion.h1>

        <motion.p
          className="font-body text-xl md:text-2xl text-muted-foreground mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: elegantEase }}
        >
          Product Manager Intern @ Whitespace Solutions
          <span className="block text-lg md:text-xl mt-1">
            Finance &amp; Information Systems at UW Foster
          </span>
        </motion.p>

        <motion.p
          className="font-body text-base md:text-lg text-foreground/60 max-w-xl mx-auto leading-relaxed mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: elegantEase }}
        >
          Numbers tell stories. I'm here to make sure they're good ones.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: elegantEase }}
        >
          <a
            href="#about"
            onClick={(e) => handleSmoothScroll(e, 'about')}
            className="inline-flex items-center px-8 py-3.5 bg-gradient-accent text-white font-medium rounded-full shadow-elegant hover:shadow-glow transition-all duration-300 transform hover:scale-105 text-sm"
          >
            Get to know me
          </a>
          <a
            href="#contact"
            onClick={(e) => handleSmoothScroll(e, 'contact')}
            className="inline-flex items-center px-8 py-3.5 border border-lavender/40 text-foreground/70 font-medium rounded-full hover:border-lavender hover:text-lavender transition-all duration-300 text-sm"
          >
            Say hello
          </a>
        </motion.div>

      </div>

      {/* Scroll indicator — positioned relative to the section, not the content */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="text-muted-foreground/40" size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
