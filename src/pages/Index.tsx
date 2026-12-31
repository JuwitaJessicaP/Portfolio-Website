import { Sprite } from "@/components/Icons";
import { Header, Hero } from "@/components/Hero";
import { AboutBook } from "@/components/AboutBook";
import { Experience } from "@/components/Experience";
import { CallButton, Contact, Footer } from "@/components/Contact";
import { HomeSeo } from "@/components/Seo";

const Index = () => (
  <>
    <HomeSeo />
    <Sprite />
    <Header />
    <main>
      <Hero />
      <AboutBook />
      <Experience />
      <Contact />
    </main>
    <Footer />
    <CallButton />
  </>
);

export default Index;
