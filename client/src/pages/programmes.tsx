import ProgrammesHeroSection from "@/components/programmes/programmes-hero-section";
import TheoryOfChangeSection from "@/components/programmes/theory-of-change-section";
import CurrentProgrammesSection from "@/components/programmes/current-programmes-section";
import { Helmet } from 'react-helmet';

const Programmes = () => {
  return (
    <>
      <Helmet>
        <title>BRAVE Programmes | Educational Support for Girls</title>
        <meta 
          name="description" 
          content="Explore BRAVE Foundation's comprehensive programmes providing educational support, mentorship, and life skills to girls in Manenberg."
        />
        <meta property="og:title" content="BRAVE Programmes | Educational Support for Girls" />
        <meta property="og:description" content="Explore BRAVE Foundation's comprehensive programmes providing educational support, mentorship, and life skills to girls in Manenberg." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org/programmes" />
      </Helmet>
      <div>
        <ProgrammesHeroSection />
        <TheoryOfChangeSection />
        <CurrentProgrammesSection />
      </div>
    </>
  );
};

export default Programmes;
