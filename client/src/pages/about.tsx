import AboutHeroSection from "@/components/about/about-hero-section";
import VideoPlayer from "@/components/ui/video-player";
import OriginStorySection from "@/components/about/origin-story-section";
import BraveTodaySection from "@/components/about/brave-today-section";
import ValuesMandateSection from "@/components/about/values-mandate-section";
import { Helmet } from 'react-helmet';
import groupPortrait from "@assets/group-portrait.jpg";
import portrait4 from "@assets/portrait-4.jpg";
import portrait6 from "@assets/portrait-6.jpg";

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
        
        {/* Community Gallery Section */}
        <div className="py-16 bg-brave-light-gray">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6 font-montserrat text-brave-gray">Our BRAVE Community</h2>
              <p className="text-lg max-w-3xl mx-auto">
                Meet some of the inspiring young women who are part of the BRAVE family. 
                Their confidence, joy, and determination show the impact of our work.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <img 
                  src={portrait4} 
                  alt="BRAVE participant showing confidence and style" 
                  className="w-full h-80 object-cover rounded-lg shadow-lg mb-4"
                />
                <h3 className="font-semibold text-lg">Building Confidence</h3>
                <p className="text-gray-600">Every girl discovers her unique style and voice through BRAVE.</p>
              </div>
              
              <div className="text-center">
                <img 
                  src={portrait6} 
                  alt="BRAVE participant with positive attitude" 
                  className="w-full h-80 object-cover rounded-lg shadow-lg mb-4"
                />
                <h3 className="font-semibold text-lg">Positive Mindset</h3>
                <p className="text-gray-600">Focus on the good - a motto that guides our community.</p>
              </div>
              
              <div className="text-center md:col-span-1">
                <img 
                  src={groupPortrait} 
                  alt="BRAVE community group showing unity and joy" 
                  className="w-full h-80 object-cover rounded-lg shadow-lg mb-4"
                />
                <h3 className="font-semibold text-lg">Sisterhood</h3>
                <p className="text-gray-600">Together we are stronger - building lasting friendships and support.</p>
              </div>
            </div>
          </div>
        </div>
        
        <BraveTodaySection />
        <ValuesMandateSection />
      </div>
    </>
  );
};

export default About;
