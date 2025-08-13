import HeroSection from "@/components/home/hero-section";
import WhoWeServeSection from "@/components/home/who-we-serve-section";
import WhyGirlsSection from "@/components/home/why-girls-section";
import ProgramsHighlightSection from "@/components/home/programs-highlight-section";
import AccomplishmentsSection from "@/components/home/accomplishments-section";
import TestimonialsSection from "@/components/home/testimonials-section";
import { Helmet } from 'react-helmet';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>BRAVE Foundation | Empowering Girls Through Education</title>
        <meta 
          name="description" 
          content="BRAVE Foundation empowers girls in Manenberg through education, mentorship, and community engagement to help them reach their full potential."
        />
        <meta property="og:title" content="BRAVE Foundation | Empowering Girls Through Education" />
        <meta property="og:description" content="BRAVE Foundation empowers girls in Manenberg through education, mentorship, and community engagement to help them reach their full potential." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org" />
      </Helmet>
      <div>
        <HeroSection />
        <WhoWeServeSection />
        <WhyGirlsSection />
        <ProgramsHighlightSection />
        <AccomplishmentsSection />
        <TestimonialsSection />


      </div>
    </>
  );
};

export default Home;
