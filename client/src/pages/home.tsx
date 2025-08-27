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
        
        {/* Animated BRAVE cartoon illustrations throughout the page */}
        <div className="fixed top-20 right-8 z-20">
          <AnimatedIllustration 
            src="/attached_assets/generated_images/cartoon_brave_girl_dancing_814b07f8.png" 
            alt="Cartoon BRAVE girl dancing with joy and confidence" 
            size="md" 
            animation="dynamic-dance"
          />
        </div>
        
        <div className="absolute top-[100vh] right-8 hidden xl:block z-10">
          <AnimatedIllustration 
            src="/attached_assets/generated_images/cartoon_superhero_girl_pose_c31a5d07.png" 
            alt="Cartoon BRAVE girl in empowering pose" 
            size="md" 
            animation="celebration"
          />
        </div>
        
        <GSAPSection animationType="fadeUp" stagger={0.2}>
          <WhoWeServeSection />
        </GSAPSection>
        
        <div className="absolute top-[150vh] left-8 hidden lg:block z-10">
          <AnimatedIllustration 
            src="/attached_assets/generated_images/cartoon_girl_reading_book_8c9a1102.png" 
            alt="Cartoon BRAVE girl reading and learning" 
            size="md" 
            animation="dynamic-dance"
          />
        </div>
        
        <div className="absolute top-[180vh] right-4 hidden lg:block z-10">
          <AnimatedIllustration 
            src="/attached_assets/generated_images/cartoon_girl_celebrating_victory_f01b0206.png" 
            alt="Cartoon BRAVE girl celebrating achievements" 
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
            src="/attached_assets/generated_images/cartoon_brave_girl_dancing_814b07f8.png" 
            alt="Cartoon BRAVE girl dancing with energy" 
            size="sm" 
            animation="dynamic-dance"
          />
        </div>
        
        <div className="absolute top-[350vh] left-4 hidden lg:block z-10">
          <AnimatedIllustration 
            src="/attached_assets/generated_images/cartoon_girl_with_computer_a04e3ae0.png" 
            alt="Cartoon BRAVE girl learning with technology" 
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
