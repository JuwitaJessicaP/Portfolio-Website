import { motion } from 'framer-motion';
import { Mail, MapPin, Instagram, Linkedin, Github } from 'lucide-react';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';

const socials = [
  { name: 'Instagram', url: 'https://www.instagram.com/juwitajessicaa/', icon: Instagram, handle: '@juwitajessicaa' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/juwita-jessica-pangestu/', icon: Linkedin, handle: 'Juwita Jessica Pangestu' },
  { name: 'GitHub', url: 'https://github.com/JuwitaJessicaP', icon: Github, handle: 'JuwitaJessicaP' },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 border-t border-border/50 bg-gradient-hero">
      <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="font-body text-sm uppercase tracking-[0.2em] text-blush mb-4">
            Let's talk
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground leading-snug">
            Get in touch
          </h2>
          <p className="text-foreground/60 text-sm md:text-base leading-relaxed mt-4 max-w-md mx-auto">
            Whether it's an opportunity, a collaboration, or just to say hi —
            my inbox is always open.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <a
              href="mailto:jessica.fiona2004@gmail.com"
              className="inline-flex items-center gap-2 px-7 py-3 bg-gradient-accent text-white text-sm font-medium rounded-full shadow-soft hover:shadow-elegant transition-all duration-300 hover:scale-[1.02]"
            >
              <Mail size={16} />
              jessica.fiona2004@gmail.com
            </a>
            <span className="inline-flex items-center gap-1.5 text-foreground/50 text-sm">
              <MapPin size={14} className="text-rose-gold" />
              Seattle, Washington
            </span>
          </div>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-3 gap-4 mt-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {socials.map((link) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-xl bg-card border border-border/60 hover:border-blush/30 hover:shadow-soft transition-all duration-300"
                variants={staggerItem}
                whileHover={{ y: -3 }}
              >
                <div className="h-10 w-10 mx-auto rounded-lg bg-blush/10 flex items-center justify-center mb-3 group-hover:bg-blush/15 transition-colors">
                  <Icon className="text-blush" size={18} />
                </div>
                <p className="font-display text-sm font-semibold text-foreground">
                  {link.name}
                </p>
                <p className="text-xs text-foreground/50 mt-0.5 truncate">
                  {link.handle}
                </p>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
