import ProgrammesHeroSection from "@/components/programmes/programmes-hero-section";
import TheoryOfChangeSection from "@/components/programmes/theory-of-change-section";
import CurrentProgrammesSection from "@/components/programmes/current-programmes-section";
import InstagramFeedSection from "@/components/programmes/instagram-feed-section";
import PageTransitionWrapper from "@/components/ui/page-transition-wrapper";
import { Helmet } from 'react-helmet';
import portrait1 from "@assets/portrait-1.jpg";
import portrait2 from "@assets/portrait-2.jpg";
import portrait7 from "@assets/portrait-7.jpg";
import dancingImage from "@assets/generated_images/Girls_dancing_together_2eb5e05b.png";
import AnimatedImage from "@/components/ui/animated-image";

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
                {/* Authentic vintage photo album style */}
                <div className="retro-photo-album mb-6">
                  <div className="relative">
                    {/* Vintage photo corners (tape style) */}
                    <div className="retro-photo-corners -top-2 -left-2"></div>
                    <div className="retro-photo-corners -top-2 -right-2"></div>
                    <div className="retro-photo-corners -bottom-2 -left-2"></div>
                    <div className="retro-photo-corners -bottom-2 -right-2"></div>
                    
                    <div className="retro-photo-frame">
                      <img 
                        src={portrait1} 
                        alt="BRAVE participant radiating confidence and joy" 
                        className="w-full h-72 object-cover retro-photo-filter"
                      />
                      <div className="retro-photo-overlay"></div>
                      <div className="photo-caption">
                        "Building confidence, one smile at a time" - 2024
                      </div>
                    </div>
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">Confidence & Joy</h3>
                <p className="text-gray-600">
                  Our programmes help girls develop genuine confidence and find joy in their achievements.
                </p>
              </div>
              
              <div className="text-center">
                {/* Authentic vintage photo album style */}
                <div className="retro-photo-album mb-6">
                  <div className="relative">
                    {/* Vintage photo corners (tape style) */}
                    <div className="retro-photo-corners -top-2 -left-2"></div>
                    <div className="retro-photo-corners -top-2 -right-2"></div>
                    <div className="retro-photo-corners -bottom-2 -left-2"></div>
                    <div className="retro-photo-corners -bottom-2 -right-2"></div>
                    
                    <div className="retro-photo-frame">
                      <img 
                        src={portrait2} 
                        alt="BRAVE participant engaged in learning discussion" 
                        className="w-full h-72 object-cover retro-photo-filter"
                      />
                      <div className="retro-photo-overlay"></div>
                      <div className="photo-caption">
                        "Learning together in our safe space" - Manenberg 2024
                      </div>
                    </div>
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">Active Learning</h3>
                <p className="text-gray-600">
                  Through interactive sessions, girls learn to engage actively and share their thoughts openly.
                </p>
              </div>
              
              <div className="text-center">
                {/* Authentic vintage photo album style */}
                <div className="retro-photo-album mb-6" style={{ transform: 'rotate(0.5deg)' }}>
                  <div className="relative">
                    {/* Vintage photo corners (tape style) */}
                    <div className="retro-photo-corners -top-2 -left-2"></div>
                    <div className="retro-photo-corners -top-2 -right-2"></div>
                    <div className="retro-photo-corners -bottom-2 -left-2"></div>
                    <div className="retro-photo-corners -bottom-2 -right-2"></div>
                    
                    <div className="retro-photo-frame">
                      <img 
                        src={portrait7} 
                        alt="BRAVE participants supporting each other" 
                        className="w-full h-72 object-cover retro-photo-filter"
                      />
                      <div className="retro-photo-overlay"></div>
                      <div className="photo-caption">
                        "Sisterhood & support every step" - Cape Town 2024
                      </div>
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

        {/* Creative Expression Section */}
        <div className="py-16 bg-brave-light-gray">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-1 md:order-1">
                <div className="rounded-lg overflow-hidden shadow-xl">
                  <AnimatedImage
                    src={dancingImage}
                    alt="BRAVE girls expressing creativity through dance and movement"
                    animationType="fadeIn"
                    delay={0.2}
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>
              <div className="order-2 md:order-2">
                <h3 className="text-2xl font-bold mb-4 font-montserrat text-brave-gray">Creative Expression</h3>
                <p className="text-lg leading-relaxed mb-6">
                  Through dance, arts, and creative activities, our participants discover new ways to express themselves 
                  and build confidence. These programmes provide safe spaces for girls to explore their creativity, 
                  develop their unique voices, and connect with their community through shared experiences.
                </p>
                <p className="text-brave-teal font-medium">
                  Unlocking potential through creative expression and movement.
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
