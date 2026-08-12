import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import EducationSection from '@/components/EducationSection';
import ExperienceSection from '@/components/ExperienceSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Juwita Jessica Pangestu | PM Intern @ Whitespace Solutions | Finance &amp; IS @ UW Foster</title>
        <meta
          name="description"
          content="Juwita Jessica Pangestu is a Product Manager Intern at Whitespace Solutions and a double major in Finance and Information Systems at UW Foster School of Business."
        />
        <link rel="canonical" href="https://juwitajessica.com/" />
      </Helmet>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
