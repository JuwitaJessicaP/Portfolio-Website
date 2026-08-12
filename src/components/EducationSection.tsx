import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import { fadeUp, staggerContainer, staggerItem, scaleIn, viewportOnce } from '@/lib/animations';

type EduStatus = 'upcoming' | 'current' | 'completed';

type EducationItem = {
  institution: string;
  period: string;
  degree: string;
  note?: string;
  status: EduStatus;
  logo?: string;
  tags?: string[];
};

const education: EducationItem[] = [
  {
    institution: 'University of Washington',
    period: '2025 \u2013 2027',
    degree: 'B.A. in Finance & Information Systems',
    note: 'Foster School of Business',
    status: 'current',
    logo: '/logo/uw.png',
    tags: ['Foster School', 'Double Major', 'Seattle, WA']
  },
  {
    institution: 'Bellevue College',
    period: '2023 \u2013 2025',
    degree: "A.A.S. in Business Administration",
    note: 'President & Treasurer of Indonesian Club, Treasurer of Business Leadership Community, Accountant of Tech Club',
    status: 'completed',
    logo: '/logo/BC.jpg',
    tags: ['President', 'Treasurer', 'Accountant']
  },
  {
    institution: 'Jakarta International College',
    period: '2022 \u2013 2023',
    degree: 'General Studies',
    note: '4.00 GPA, UNESCO Kebaya Foundation student representative',
    status: 'completed',
    logo: '/logo/JIC.jpeg',
    tags: ['4.00 GPA', 'UNESCO Rep']
  },
  {
    institution: 'Saint Joseph College',
    period: '2020 \u2013 2022',
    degree: 'Science & Mathematics',
    note: '93.88/100, Musical Band, Science Club',
    status: 'completed',
    logo: '/logo/st-joseph.jpeg',
    tags: ['93.88/100', 'Musical Band']
  }
];

const statusLabel = (status: EduStatus) => {
  if (status === 'current') return { text: 'Current', cls: 'bg-blush/15 text-blush' };
  return { text: 'Completed', cls: 'bg-foreground/[0.06] text-foreground/50' };
};

const EducationSection = () => {
  return (
    <section id="education" className="py-24 border-t border-border/50">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          className="mb-14"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="font-body text-sm uppercase tracking-[0.2em] text-blush mb-4">
            Where I've studied
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground leading-snug">
            Education
          </h2>
        </motion.div>

        {/* Vertical timeline — single column, left-aligned */}
        <div className="relative pl-8">
          {/* Timeline rail */}
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border" />

          <motion.div
            className="space-y-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {education.map((edu) => {
              const badge = statusLabel(edu.status);
              return (
                <motion.div
                  key={edu.institution}
                  className="relative"
                  variants={staggerItem}
                >
                  {/* Dot on rail — vertically centered on card */}
                  <motion.div
                    className="absolute -left-8 top-1/2 -translate-y-1/2 h-[9px] w-[9px] rounded-full bg-blush ring-[3px] ring-background z-10"
                    variants={scaleIn}
                  />

                  {/* Card */}
                  <div className="p-5 rounded-xl bg-card border border-border/60 hover:border-blush/30 hover:shadow-soft transition-all duration-300">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-foreground/[0.03] overflow-hidden flex items-center justify-center border border-border/40">
                          {edu.logo ? (
                            <img src={edu.logo} alt="" className="object-contain h-6 w-6" />
                          ) : (
                            <GraduationCap className="text-blush" size={16} />
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Calendar size={13} />
                          <span className="text-xs">{edu.period}</span>
                        </div>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${badge.cls}`}>
                        {badge.text}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {edu.institution}
                    </h3>
                    <p className="font-body text-sm text-blush mt-0.5">
                      {edu.degree}
                    </p>

                    {edu.note && (
                      <p className="text-xs text-foreground/50 leading-relaxed mt-2">
                        {edu.note}
                      </p>
                    )}

                    {edu.tags?.length ? (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {edu.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 text-[11px] rounded-full bg-foreground/[0.04] text-foreground/55 border border-border/30"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
