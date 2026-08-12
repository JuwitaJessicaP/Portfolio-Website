import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';

type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  description: string;
  logo?: string;
};

const ExperienceSection = () => {
  const experiences: ExperienceItem[] = [
    {
      title: "Product Manager Intern",
      company: "Whitespace Solutions",
      period: "Jul 2026 – Present",
      logo: "/logo/whitespace.svg",
      description: "Shaping product requirements and coordinating between design and engineering to ship features for Whitespace's talent platform. Jakarta, Indonesia (Hybrid)."
    },
    {
      title: "Student Assistant",
      company: "Bay Laurel Catering, University of Washington",
      period: "Sep 2025 – Present",
      description: "Collaborate with a diverse team to deliver high-quality dining experiences for faculty and campus events, supporting large-scale catering operations."
    },
    {
      title: "President",
      company: "Bellevue Indonesian Club",
      period: "Jun 2024 – Jun 2025",
      description: "Led campus tours for new Indonesian students, organized BIC's booth at the International Night Market engaging 200+ students, and raised $900 through fundraising food sales."
    },
    {
      title: "Treasurer",
      company: "Bellevue College Business Leadership Community",
      period: "Jun 2024 – Jun 2025",
      description: "Managed a $57,000 S&A fund and developed a $68,000 annual budget. Moderated a Foster School of Business panel and coordinated 100+ attendees at BLC Alumni Night."
    },
    {
      title: "Accountant",
      company: "BC Tech Club",
      period: "May 2024 – May 2025",
      description: "Managed and reconciled a $19.5K annual budget, allocated funds for BCHacks 2024 with 160 participants, and monitored team presentations as a judge."
    },
    {
      title: "Treasurer",
      company: "Bellevue Indonesian Club",
      period: "Sep 2023 – Jun 2024",
      description: "Managed the club's budget and maintained accurate financial records, forecasted event budgets, and oversaw financial planning for cultural and community initiatives."
    },
    {
      title: "Content Creator",
      company: "Lemon8",
      period: "Apr – Oct 2023",
      description: "Created beauty and lifestyle content with top posts reaching 68,000+ views, designed visually engaging posts in Canva, and optimized content strategy through engagement analytics."
    },
    {
      title: "Accounting Data Coordinator",
      company: "Hotel Gajah Mada Graha",
      period: "May – Jul 2023",
      description: "Audited and reconciled departmental financial reports in Excel, improving accuracy by 10%. Assisted with month-end closing and financial statement reviews."
    },
    {
      title: "Student Representative",
      company: "UNESCO",
      period: "Jan 2023",
      description: "Represented students at the UNESCO Kebaya Foundation event, advocating for Indonesian National Kebaya Day and promoting cultural recognition on an international platform."
    },
    {
      title: "Founder",
      company: "Queen Fluffy",
      period: "Jun – Jul 2022",
      description: "Managed operations, finances, and order fulfillment for 20+ weekly customer orders, providing responsive customer service via social media."
    },
  ];

  return (
    <section id="experience" className="py-24 border-t border-border/50">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <motion.div
          className="mb-14"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="font-body text-sm uppercase tracking-[0.2em] text-lavender mb-4">
            What I've been up to
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground leading-snug">
            Experience
          </h2>
        </motion.div>

        <motion.div
          className="space-y-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
              className="group flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8 p-6 rounded-2xl border border-transparent hover:border-border/50 hover:bg-foreground/[0.02] transition-all duration-300"
            >
              {/* Date */}
              <div className="flex items-center gap-2 text-muted-foreground shrink-0 sm:w-40 sm:pt-1">
                <Calendar size={14} />
                <span className="text-sm">{exp.period}</span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-2.5">
                  {exp.logo && (
                    <div className="h-8 w-8 rounded-lg bg-foreground/[0.03] overflow-hidden flex items-center justify-center border border-border/40 shrink-0">
                      <img src={exp.logo} alt="" className="object-contain h-6 w-6" />
                    </div>
                  )}
                  <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-lavender transition-colors">
                    {exp.title}
                  </h3>
                </div>
                <p className="font-body text-sm text-rose mt-0.5 mb-2">
                  {exp.company}
                </p>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
