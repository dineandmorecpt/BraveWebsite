import AboutHeroSection from "@/components/about/about-hero-section";
import OriginStorySection from "@/components/about/origin-story-section";
import BraveTodaySection from "@/components/about/brave-today-section";
import ValuesMandateSection from "@/components/about/values-mandate-section";
import { Helmet } from 'react-helmet';
import groupPortrait from "@assets/group-portrait.jpg";
import portrait4 from "@assets/portrait-4.jpg";
import portrait6 from "@assets/portrait-6.jpg";
import portraitFeatured from "@assets/portrait-featured.jpg";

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
        
        {/* Featured Portrait Section */}
        <div className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">Empowering the Next Generation</h2>
              <div className="mb-8">
                <img 
                  src={portraitFeatured} 
                  alt="BRAVE participant portrait showcasing confidence and determination" 
                  className="w-full max-w-md mx-auto h-96 object-cover rounded-lg shadow-xl"
                />
              </div>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Each young woman in our programme represents hope, potential, and the power of education. 
                Through BRAVE, girls discover their strength, build confidence, and develop the skills needed 
                to create positive change in their communities.
              </p>
            </div>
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
        
        {/* Road Trips Section */}
        <div className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 font-montserrat text-brave-gray">Road Trips</h2>
              <p className="text-lg leading-relaxed">
                BRAVE conducted eight road trips between 2015 and 2019 across South Africa, Kenya, Tanzania and the United States. The road trips were designed to connect girls across borders, inspire political participation and advocate for girls and the conditions girls face around the world.
              </p>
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
