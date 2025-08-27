import HeroSection from "@/components/home/hero-section";
import WhoWeServeSection from "@/components/home/who-we-serve-section";
import WhyGirlsSection from "@/components/home/why-girls-section";
import ProgramsHighlightSection from "@/components/home/programs-highlight-section";
import AccomplishmentsSection from "@/components/home/accomplishments-section";
import TestimonialsSection from "@/components/home/testimonials-section";
import ImagePreloader from "@/components/ui/image-preloader";
import GSAPSection from "@/components/ui/gsap-section";
import PageTransitionWrapper from "@/components/ui/page-transition-wrapper";
import AnimatedIllustration from "@/components/common/animated-illustration";
import { Helmet } from 'react-helmet';

// Import authentic BRAVE photos
import radicalMeetup from "@assets/radical-meetup-1.jpg";
import danceClub from "@assets/dance-club-1.jpg";
import microadventure from "@assets/microadventure-1.jpg";
import confidenceImg from "@assets/portrait-featured.jpg";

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
      <div className="relative">
        <HeroSection />
        
        {/* Animated BRAVE photos throughout the page */}
        <div className="fixed top-20 right-8 z-20">
          <AnimatedIllustration 
            src={confidenceImg} 
            alt="BRAVE girl showing confidence and empowerment" 
            size="md" 
            animation="dynamic-dance"
          />
        </div>
        
        <div className="absolute top-[100vh] right-8 hidden xl:block z-10">
          <AnimatedIllustration 
            src={radicalMeetup} 
            alt="BRAVE Radical Meet-Up session" 
            size="md" 
            animation="celebration"
          />
        </div>
        
        <GSAPSection animationType="fadeUp" stagger={0.2}>
          <WhoWeServeSection />
        </GSAPSection>
        
        <div className="absolute top-[150vh] left-8 hidden lg:block z-10">
          <AnimatedIllustration 
            src={radicalMeetup} 
            alt="BRAVE Radical Meet-Up session" 
            size="md" 
            animation="dynamic-dance"
          />
        </div>
        
        <div className="absolute top-[180vh] right-4 hidden lg:block z-10">
          <AnimatedIllustration 
            src="/attached_assets/IMG_1357_1754044421662.JPG" 
            alt="BRAVE girls showing confidence and our approach" 
            size="sm" 
            animation="celebration"
          />
        </div>
        
        <GSAPSection animationType="slideLeft" delay={0.2}>
          <WhyGirlsSection />
        </GSAPSection>
        
        <div className="absolute top-[200vh] right-16 hidden xl:block z-10">
          <AnimatedIllustration 
            src={danceClub} 
            alt="BRAVE Dance Club activities" 
            size="md" 
            animation="celebration"
          />
        </div>
        
        <GSAPSection animationType="scale" delay={0.1} stagger={0.15}>
          <ProgramsHighlightSection />
        </GSAPSection>
        
        <div className="absolute top-[250vh] left-16 hidden lg:block z-10">
          <AnimatedIllustration 
            src={microadventure} 
            alt="BRAVE Microadventure experience" 
            size="md" 
            animation="excited-bounce"
          />
        </div>
        
        <div className="absolute top-[300vh] right-12 hidden lg:block z-10">
          <AnimatedIllustration 
            src="/attached_assets/Dance Club-2_1754039249066.JPG" 
            alt="BRAVE girls showing energy through our dance approach" 
            size="sm" 
            animation="dynamic-dance"
          />
        </div>
        
        <div className="absolute top-[350vh] left-4 hidden lg:block z-10">
          <AnimatedIllustration 
            src="/attached_assets/IMG_3475_1754048786789.JPG" 
            alt="BRAVE girls community sisterhood and our approach" 
            size="md" 
            animation="celebration"
          />
        </div>
        
        <GSAPSection animationType="fadeUp" stagger={0.1}>
          <AccomplishmentsSection />
        </GSAPSection>
        <GSAPSection animationType="slideRight" delay={0.3}>
          <TestimonialsSection />
        </GSAPSection>
      </div>
    </>
  );
};

export default Home;
