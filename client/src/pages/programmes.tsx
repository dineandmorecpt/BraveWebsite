import ProgrammesHeroSection from "@/components/programmes/programmes-hero-section";
import TheoryOfChangeSection from "@/components/programmes/theory-of-change-section";
import CurrentProgrammesSection from "@/components/programmes/current-programmes-section";
import InstagramFeedSection from "@/components/programmes/instagram-feed-section";
import PageTransitionWrapper from "@/components/ui/page-transition-wrapper";
import { Helmet } from 'react-helmet';
import portrait1 from "@assets/portrait-1.jpg";
import portrait2 from "@assets/portrait-2.jpg";
import portrait7 from "@assets/portrait-7.jpg";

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
      <PageTransitionWrapper>
        <ProgrammesHeroSection />
        <TheoryOfChangeSection />
        <CurrentProgrammesSection />
        
        {/* Programme Impact Gallery */}
        <div className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6 font-montserrat text-brave-gray">
                Programme Impact
              </h2>
              <p className="text-lg max-w-3xl mx-auto">
                See the transformation in our participants as they grow through our programmes, 
                developing confidence, leadership skills, and joy in learning.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                {/* Retro photo album style */}
                <div className="p-3 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg mb-4 transform hover:rotate-1 transition-transform duration-300">
                  <div className="relative">
                    {/* Photo corners */}
                    <div className="absolute -top-1 -left-1 w-3 h-3 bg-amber-600 transform rotate-45 z-10 opacity-60"></div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-600 transform rotate-45 z-10 opacity-60"></div>
                    <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-amber-600 transform rotate-45 z-10 opacity-60"></div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-amber-600 transform rotate-45 z-10 opacity-60"></div>
                    
                    <div className="border-4 border-white shadow-inner relative overflow-hidden rounded">
                      <img 
                        src={portrait1} 
                        alt="BRAVE participant radiating confidence and joy" 
                        className="w-full h-72 object-cover filter sepia-[0.05] contrast-105 brightness-95"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-200/5 to-yellow-400/3 mix-blend-multiply"></div>
                    </div>
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">Confidence & Joy</h3>
                <p className="text-gray-600">
                  Our programmes help girls develop genuine confidence and find joy in their achievements.
                </p>
              </div>
              
              <div className="text-center">
                {/* Retro photo album style */}
                <div className="p-3 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg mb-4 transform hover:-rotate-1 transition-transform duration-300">
                  <div className="relative">
                    {/* Photo corners */}
                    <div className="absolute -top-1 -left-1 w-3 h-3 bg-amber-600 transform rotate-45 z-10 opacity-60"></div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-600 transform rotate-45 z-10 opacity-60"></div>
                    <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-amber-600 transform rotate-45 z-10 opacity-60"></div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-amber-600 transform rotate-45 z-10 opacity-60"></div>
                    
                    <div className="border-4 border-white shadow-inner relative overflow-hidden rounded">
                      <img 
                        src={portrait2} 
                        alt="BRAVE participant engaged in learning discussion" 
                        className="w-full h-72 object-cover filter sepia-[0.05] contrast-105 brightness-95"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-200/5 to-yellow-400/3 mix-blend-multiply"></div>
                    </div>
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">Active Learning</h3>
                <p className="text-gray-600">
                  Through interactive sessions, girls learn to engage actively and share their thoughts openly.
                </p>
              </div>
              
              <div className="text-center">
                {/* Retro photo album style */}
                <div className="p-3 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg mb-4 transform hover:rotate-2 transition-transform duration-300">
                  <div className="relative">
                    {/* Photo corners */}
                    <div className="absolute -top-1 -left-1 w-3 h-3 bg-amber-600 transform rotate-45 z-10 opacity-60"></div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-600 transform rotate-45 z-10 opacity-60"></div>
                    <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-amber-600 transform rotate-45 z-10 opacity-60"></div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-amber-600 transform rotate-45 z-10 opacity-60"></div>
                    
                    <div className="border-4 border-white shadow-inner relative overflow-hidden rounded">
                      <img 
                        src={portrait7} 
                        alt="BRAVE participants supporting each other" 
                        className="w-full h-72 object-cover filter sepia-[0.05] contrast-105 brightness-95"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-200/5 to-yellow-400/3 mix-blend-multiply"></div>
                    </div>
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">Peer Support</h3>
                <p className="text-gray-600">
                  Building strong friendships and support networks that extend beyond our programmes.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Instagram Feed Section */}
        <InstagramFeedSection />
      </PageTransitionWrapper>
    </>
  );
};

export default Programmes;
