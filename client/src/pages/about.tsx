import AboutHeroSection from "@/components/about/about-hero-section";
import VideoPlayer from "@/components/ui/video-player";
import OriginStorySection from "@/components/about/origin-story-section";
import BraveTodaySection from "@/components/about/brave-today-section";
import ValuesMandateSection from "@/components/about/values-mandate-section";
import { Helmet } from 'react-helmet';

const About = () => {
  return (
    <>
      <Helmet>
        <title>About BRAVE | Our Story, Mission & Vision</title>
        <meta 
          name="description" 
          content="Learn about BRAVE Foundation's story, mission and vision for empowering girls in Manenberg through education."
        />
        <meta property="og:title" content="About BRAVE | Our Story, Mission & Vision" />
        <meta property="og:description" content="Learn about BRAVE Foundation's story, mission and vision for empowering girls in Manenberg through education." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org/about" />
      </Helmet>
      <div>
        <AboutHeroSection />
        
        {/* Video Section */}
        <div className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <VideoPlayer 
              posterImage="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080"
              className="max-w-5xl mx-auto"
            />
          </div>
        </div>
        
        <OriginStorySection />
        <BraveTodaySection />
        <ValuesMandateSection />
      </div>
    </>
  );
};

export default About;
