import { motion } from 'framer-motion';
import { slideInLeft, slideInRight, staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';
import profileImage from '@/assets/Juwita-Jessica-Pangestu.png';

const AboutSection = () => {
  const strengths = [
    {
      label: "Finance & Analytics",
      items: ["Financial Analysis", "Accounting", "Budgeting & Management"]
    },
    {
      label: "Creative & Digital",
      items: ["Content Creation", "Editing & Design", "Social Media"]
    }
  ];

  return (
    <section id="about" className="py-24 border-t border-border/50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-stretch">
          {/* Profile Image */}
          <motion.div
            className="lg:col-span-2 flex justify-center"
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div className="relative w-full max-w-xs lg:max-w-none">
              <div className="absolute inset-0 bg-gradient-accent rounded-3xl blur-2xl opacity-15 scale-105"></div>
              <img
                src={profileImage}
                alt="Jessica Pangestu"
                className="relative w-full h-72 sm:h-80 lg:h-full rounded-3xl object-cover shadow-elegant"
              />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            className="lg:col-span-3"
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <p className="font-body text-sm uppercase tracking-[0.2em] text-lavender mb-4">
              A little about me
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8 leading-snug">
              I love where numbers<br className="hidden md:block" />
              meet <span className="italic text-lavender">creativity</span>.
            </h2>

            <div className="space-y-5 text-base text-foreground/75 leading-relaxed">
              <p>
                I'm currently double majoring in Finance and Information Systems at UW's Foster School of Business. I've always been drawn to the analytical side of things, but what really excites me is finding the creative angle in finance, whether that's through content, strategy, or problem solving.
              </p>
              <p>
                Outside the classroom, I've held leadership roles managing budgets and organizing events for student clubs, and I've spent time building my own content on Lemon8. I'm happiest when I can combine structure with a personal touch.
              </p>
            </div>

            {/* Skills */}
            <motion.div
              className="grid sm:grid-cols-2 gap-5 mt-10"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {strengths.map((group, index) => (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className="p-5 rounded-2xl bg-foreground/[0.03] border border-border/40"
                >
                  <h3 className="font-body font-semibold text-foreground mb-3 text-sm">
                    {group.label}
                  </h3>
                  <ul className="space-y-1.5">
                    {group.items.map((item, i) => (
                      <li key={i} className="text-muted-foreground text-sm flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-lavender/60"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
