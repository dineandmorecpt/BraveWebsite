import ProgrammesHeroSection from "@/components/programmes/programmes-hero-section";
import TheoryOfChangeSection from "@/components/programmes/theory-of-change-section";
import CurrentProgrammesSection from "@/components/programmes/current-programmes-section";
import InstagramFeedSection from "@/components/programmes/instagram-feed-section";
import PageTransitionWrapper from "@/components/ui/page-transition-wrapper";
import AnimatedIllustration from "@/components/common/animated-illustration";
import { Helmet } from 'react-helmet';
import portrait1 from "@assets/portrait-4.jpg";
import portrait2 from "@assets/portrait-6.jpg";
import portrait7 from "@assets/portrait-featured.jpg";
import studyingGirls from "@assets/generated_images/Girls_studying_together_illustration_bfdc16aa.png";
import leadershipMeeting from "@assets/generated_images/Young_women_leadership_meeting_a58096b8.png";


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
      <PageTransitionWrapper location="/programmes">
        <ProgrammesHeroSection />
        <TheoryOfChangeSection />
        <CurrentProgrammesSection />
        
        {/* Programme Impact Gallery */}
        <div className="py-16 bg-white relative">
          {/* Additional floating BRAVE programme photos */}
          <div className="absolute top-32 right-16 hidden xl:block">
            <AnimatedIllustration 
              src={portrait7} 
              alt="BRAVE programme participant showing growth" 
              size="md" 
              animation="excited-bounce"
            />
          </div>
          
          <div className="absolute top-[120vh] left-8 hidden lg:block z-10">
            <AnimatedIllustration 
              src="/attached_assets/generated_images/cartoon_brave_girl_dancing_814b07f8.png" 
              alt="Cartoon BRAVE girl expressing creativity through movement" 
              size="sm" 
              animation="dynamic-dance"
            />
          </div>
          
          <div className="absolute top-[200vh] right-4 hidden lg:block z-10">
            <AnimatedIllustration 
              src="/attached_assets/generated_images/cartoon_girl_reading_book_8c9a1102.png" 
              alt="Cartoon BRAVE girl engaged in educational programming" 
              size="md" 
              animation="celebration"
            />
          </div>
          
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
                        className="w-full h-72 retro-photo-filter"
                        style={{ 
                          objectFit: 'cover', 
                          objectPosition: 'center top'
                        }}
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

        {/* Instagram Feed Section */}
        <InstagramFeedSection />
      </PageTransitionWrapper>
    </>
  );
};

export default Programmes;
