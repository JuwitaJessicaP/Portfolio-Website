import { motion } from 'framer-motion';
import { Instagram, Linkedin, Github } from 'lucide-react';
import { fadeUp, viewportOnce } from '@/lib/animations';

const Footer = () => {
  const socials = [
    { name: 'Instagram', url: 'https://www.instagram.com/juwitajessicaa/', icon: Instagram },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/juwita-jessica-pangestu/', icon: Linkedin },
    { name: 'GitHub', url: 'https://github.com/JuwitaJessicaP', icon: Github },
  ];

  return (
    <footer className="w-full bg-foreground text-background">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-12 sm:py-14">
        <motion.div
          className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:justify-between sm:text-left gap-6"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div>
            <p className="font-display text-lg font-semibold">
              Jessica Pangestu
            </p>
            <p className="text-background/50 text-sm mt-1">
              PM Intern @ Whitespace Solutions · Finance & IS @ UW Foster
            </p>
          </div>

          <div className="flex items-center gap-5">
            {socials.map((link) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/50 hover:text-background transition-colors p-2"
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 0.15 }}
                  aria-label={link.name}
                >
                  <Icon size={18} />
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-8 pt-6 border-t border-background/10 text-center">
          <p className="text-background/30 text-xs">
            &copy; {new Date().getFullYear()} Juwita Jessica Pangestu
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
