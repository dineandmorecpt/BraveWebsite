import HeroSection from "@/components/home/hero-section";
import WhoWeServeSection from "@/components/home/who-we-serve-section";
import WhyGirlsSection from "@/components/home/why-girls-section";
import ProgramsHighlightSection from "@/components/home/programs-highlight-section";
import AccomplishmentsSection from "@/components/home/accomplishments-section";
import TestimonialsSection from "@/components/home/testimonials-section";
import ImagePreloader from "@/components/ui/image-preloader";
import DeferredRender from "@/components/ui/deferred-render";
import PageTransitionWrapper from "@/components/ui/page-transition-wrapper";
import { Helmet } from 'react-helmet';

const Home = () => {
  // Preload images that will be used in below-the-fold sections
  const imagesToPreload = [
    '/attached_assets/portrait-1.jpg',
    '/attached_assets/portrait-2.jpg',
    '/attached_assets/portrait-3.jpg'
  ];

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
      <ImagePreloader images={imagesToPreload} />
      <PageTransitionWrapper>
        <HeroSection />
        <WhoWeServeSection />
        <DeferredRender delay={200}>
          <WhyGirlsSection />
        </DeferredRender>
        <DeferredRender delay={300}>
          <ProgramsHighlightSection />
        </DeferredRender>
        <DeferredRender delay={400}>
          <AccomplishmentsSection />
        </DeferredRender>
        <DeferredRender delay={500}>
          <TestimonialsSection />
        </DeferredRender>
      </PageTransitionWrapper>
    </>
  );
};

export default Home;
