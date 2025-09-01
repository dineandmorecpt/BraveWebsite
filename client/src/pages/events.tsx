import { Helmet } from 'react-helmet';
import { Calendar, MapPin, Clock } from 'lucide-react';
import PageTransitionWrapper from "@/components/ui/page-transition-wrapper";
import AnimatedIllustration from "@/components/common/animated-illustration";
import eventsBgImage from "@assets/events-hero-bg-new.jpg";
import danceClub1 from "@assets/dance-club-1.jpg";
import danceClub2 from "@assets/dance-club-2.jpg";
import danceClub3 from "@assets/dance-club-3.jpg";

// Authentic BRAVE activity photos
import groupCelebration from "@assets/radical-meetup-2.jpg";
import adventureSpirit from "@assets/microadventure-2.jpg";

import microadventure1 from "@assets/microadventure-1.jpg";
import microadventure2 from "@assets/microadventure-2.jpg";
import microadventure3 from "@assets/Microadventure-3_1754043601675.jpg";
import websiteSurfing from "@assets/website surfing_1754043644514.jpg";
import websiteImg from "@assets/website_1754043652704.jpg";
import tarahWebsite from "@assets/Tarah website_1754043844788.jpg";
import awardsDayImg1 from "@assets/Awards Day_1754042182630.jpg";
import awardsDayImg2 from "@assets/Awards Day-2_1754042199256.jpg";

const Events = () => {
  return (
    <>
      <Helmet>
        <title>BRAVE Events | Activities and Opportunities</title>
        <meta 
          name="description" 
          content="Stay updated on BRAVE Foundation's events, workshops, and activities supporting girls' education in Manenberg."
        />
        <meta property="og:title" content="BRAVE Events | Activities and Opportunities" />
        <meta property="og:description" content="Stay updated on BRAVE Foundation's events, workshops, and activities supporting girls' education in Manenberg." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org/events" />
      </Helmet>
      
      <PageTransitionWrapper location="/events">
      <div className="relative">
      {/* Hero Section */}
      <div className="relative bg-brave-light-gray">
        <div 
          className="h-[40vh] bg-cover bg-center" 
          style={{ 
            backgroundImage: `url('${eventsBgImage}')` 
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-white font-montserrat mb-6">Events & Activities</h1>
              <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto">
                Join us for inspiring workshops, dance sessions, and community gatherings
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating BRAVE activity photos */}
      <div className="absolute top-[80vh] right-8 hidden xl:block">
        <AnimatedIllustration 
          src={groupCelebration} 
          alt="BRAVE community celebrating together" 
          size="sm" 
          animation="float"
        />
      </div>
      
      {/* Current Activities Section */}
      <div className="py-16 bg-white relative">
        <div className="absolute top-20 left-12 hidden lg:block z-10">
          <AnimatedIllustration 
            src="/attached_assets/generated_images/cartoon_brave_girl_dancing_814b07f8.png" 
            alt="Cartoon BRAVE girl celebrating through dance" 
            size="md" 
            animation="dynamic-dance"
          />
        </div>
        
        <div className="absolute top-[120vh] right-8 hidden lg:block z-10">
          <AnimatedIllustration 
            src="/attached_assets/generated_images/cartoon_superhero_girl_pose_c31a5d07.png" 
            alt="Cartoon BRAVE girl showing strength and confidence" 
            size="sm" 
            animation="celebration"
          />
        </div>
        
        <div className="absolute top-[200vh] left-4 hidden lg:block z-10">
          <AnimatedIllustration 
            src="/attached_assets/generated_images/cartoon_girl_celebrating_victory_f01b0206.png" 
            alt="Cartoon BRAVE girl achieving success" 
            size="md" 
            animation="excited-bounce"
          />
        </div>
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-6 font-montserrat text-brave-gray">Our Activities</h2>
            <p className="text-lg max-w-3xl mx-auto">
              BRAVE offers various programs and activities designed to empower girls through 
              movement, creativity, and community building.
            </p>
          </div>

          {/* Dance Club Feature */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8 text-center font-montserrat text-brave-gray">Dance Club</h3>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="rounded-lg overflow-hidden shadow-lg">
                {/* Authentic vintage photo album style */}
                <div className="retro-photo-album">
                  <div className="relative">
                    <div className="retro-photo-corners -top-2 -left-2"></div>
                    <div className="retro-photo-corners -top-2 -right-2"></div>
                    <div className="retro-photo-corners -bottom-2 -left-2"></div>
                    <div className="retro-photo-corners -bottom-2 -right-2"></div>
                    
                    <div className="retro-photo-frame">
                      <img 
                        src={danceClub1} 
                        alt="BRAVE Dance Club - Group Performance" 
                        className="w-full h-64 object-cover retro-photo-filter"
                      />
                      <div className="retro-photo-overlay"></div>
                      <div className="photo-caption">
                        "Dancing our hearts out" - Studio session 2024
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-brave-light-gray">
                  <h4 className="font-semibold mb-2">Creative Expression</h4>
                  <p className="text-sm">
                    Our dance sessions encourage girls to express themselves through movement and build confidence.
                  </p>
                </div>
              </div>
              
              <div className="rounded-lg overflow-hidden shadow-lg">
                {/* Authentic vintage photo album style */}
                <div className="retro-photo-album">
                  <div className="relative">
                    <div className="retro-photo-corners -top-2 -left-2"></div>
                    <div className="retro-photo-corners -top-2 -right-2"></div>
                    <div className="retro-photo-corners -bottom-2 -left-2"></div>
                    <div className="retro-photo-corners -bottom-2 -right-2"></div>
                    
                    <div className="retro-photo-frame">
                      <img 
                        src={danceClub2} 
                        alt="BRAVE Dance Club - Floor Work" 
                        className="w-full h-64 object-cover retro-photo-filter"
                      />
                      <div className="retro-photo-overlay"></div>
                      <div className="photo-caption">
                        "Creative movement & expression" - Workshop 2024
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-brave-light-gray">
                  <h4 className="font-semibold mb-2">Strength & Flexibility</h4>
                  <p className="text-sm">
                    Dance classes help build physical strength, flexibility, and body awareness.
                  </p>
                </div>
              </div>
              
              <div className="rounded-lg overflow-hidden shadow-lg">
                {/* Authentic vintage photo album style */}
                <div className="retro-photo-album" style={{ transform: 'rotate(-0.5deg)' }}>
                  <div className="relative">
                    <div className="retro-photo-corners -top-2 -left-2"></div>
                    <div className="retro-photo-corners -top-2 -right-2"></div>
                    <div className="retro-photo-corners -bottom-2 -left-2"></div>
                    <div className="retro-photo-corners -bottom-2 -right-2"></div>
                    
                    <div className="retro-photo-frame">
                      <img 
                        src={danceClub3} 
                        alt="BRAVE Dance Club - Solo Performance" 
                        className="w-full h-64 object-cover retro-photo-filter"
                      />
                      <div className="retro-photo-overlay"></div>
                      <div className="photo-caption">
                        "Finding my voice through dance" - Performance day 2024
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-brave-light-gray">
                  <h4 className="font-semibold mb-2">Individual Growth</h4>
                  <p className="text-sm">
                    Each girl develops her own style while learning to perform with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>



          {/* Microadventures Feature */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8 text-center font-montserrat text-brave-gray">Microadventures</h3>
            {/* Main Featured Photos */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={websiteImg} 
                  alt="BRAVE Microadventure - Surfing mastery with stunning Cape Town backdrop" 
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 bg-brave-light-gray">
                  <h4 className="font-semibold mb-2">Riding the Waves</h4>
                  <p className="text-sm">
                    Against the backdrop of Cape Town's beautiful mountains, girls master surfing while building confidence and courage.
                  </p>
                </div>
              </div>
              
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={tarahWebsite} 
                  alt="BRAVE Microadventure - Determined participant conquering the ocean" 
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 bg-brave-light-gray">
                  <h4 className="font-semibold mb-2">Pure Determination</h4>
                  <p className="text-sm">
                    The focus and determination required for surfing builds mental strength that applies to all areas of life.
                  </p>
                </div>
              </div>
            </div>

            {/* Additional Activity Photos */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={websiteSurfing} 
                  alt="BRAVE Microadventure - Group surf lesson with professional instruction" 
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 bg-brave-light-gray">
                  <h4 className="font-semibold mb-2">Learning Together</h4>
                  <p className="text-sm">
                    Professional instruction ensures safe, fun learning experiences for all skill levels.
                  </p>
                </div>
              </div>
              
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={microadventure3} 
                  alt="BRAVE Microadventure - Mentorship and bonding on the beach" 
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 bg-brave-light-gray">
                  <h4 className="font-semibold mb-2">Mentorship & Connection</h4>
                  <p className="text-sm">
                    Building meaningful relationships between participants and mentors in natural settings.
                  </p>
                </div>
              </div>
              
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={microadventure1} 
                  alt="BRAVE Microadventure - Celebrating ocean achievements" 
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 bg-brave-light-gray">
                  <h4 className="font-semibold mb-2">Celebrating Success</h4>
                  <p className="text-sm">
                    Every wave conquered is a victory worth celebrating with friends and mentors.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-lg max-w-3xl mx-auto text-gray-600">
                Our Microadventures take girls beyond their comfort zones and into the natural world of Cape Town. 
                Through activities like surfing, hiking, and outdoor exploration, participants develop courage, 
                resilience, and a deep connection with their environment. These adventures teach girls that they 
                can overcome any challenge - in the water and in life.
              </p>
            </div>
          </div>

          {/* Awards Day Feature */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8 text-center font-montserrat text-brave-gray">Awards Day Celebration</h3>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={awardsDayImg1} 
                  alt="BRAVE Awards Day - Celebrating achievements with joy and community spirit" 
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 bg-brave-light-gray">
                  <h4 className="font-semibold mb-2">Celebrating Success</h4>
                  <p className="text-sm">
                    Our Awards Day brings together participants, families, and the community to celebrate achievements and milestones.
                  </p>
                </div>
              </div>
              
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={awardsDayImg2} 
                  alt="BRAVE Awards Day - Community gathering celebrating educational achievements" 
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 bg-brave-light-gray">
                  <h4 className="font-semibold mb-2">Community Pride</h4>
                  <p className="text-sm">
                    Families and community members come together to witness and celebrate the growth and achievements of our girls.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-lg max-w-3xl mx-auto text-gray-600">
                Awards Day is our annual celebration of achievement, recognizing the hard work, dedication, and 
                growth of our participants. This special event brings together girls, families, mentors, and 
                community members to honor educational milestones, leadership development, and personal growth. 
                It's a powerful reminder of what's possible when a community comes together to support young women's dreams.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events Section */}
      <div 
        className="py-16 relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/attached_assets/image_1756714598367.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-white bg-opacity-80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-6 font-montserrat text-brave-gray">Upcoming Events</h2>
            <p className="text-lg max-w-3xl mx-auto">
              Stay tuned for announcements about workshops, performances, and community events.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Event Card 1 */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <Calendar className="h-6 w-6 text-brave-teal mr-2" />
                <span className="text-brave-teal font-semibold">Weekly Sessions</span>
              </div>
              <h3 className="text-xl font-bold mb-3 font-montserrat">Dance Club</h3>
              <p className="text-gray-600 mb-4">
                Join our regular dance sessions where girls learn choreography, build confidence, and express creativity.
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <Clock className="h-4 w-4 mr-1" />
                <span>Saturdays, 2:00 PM - 4:00 PM</span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="h-4 w-4 mr-1" />
                <span>BRAVE Community Center</span>
              </div>
            </div>



            {/* Event Card 3 */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <Calendar className="h-6 w-6 text-brave-teal mr-2" />
                <span className="text-brave-teal font-semibold">Seasonal</span>
              </div>
              <h3 className="text-xl font-bold mb-3 font-montserrat">Microadventures</h3>
              <p className="text-gray-600 mb-4">
                Outdoor adventure activities like surfing, hiking, and nature exploration to build courage and resilience.
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <Clock className="h-4 w-4 mr-1" />
                <span>Seasonal outings</span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="h-4 w-4 mr-1" />
                <span>Cape Town beaches & nature spots</span>
              </div>
            </div>

            {/* Event Card 4 */}
            <div className="bg-white rounded-lg shadow-lg p-6 md:col-span-2 lg:col-span-1">
              <div className="flex items-center mb-4">
                <Calendar className="h-6 w-6 text-brave-teal mr-2" />
                <span className="text-brave-teal font-semibold">Special Events</span>
              </div>
              <h3 className="text-xl font-bold mb-3 font-montserrat">Community Performances</h3>
              <p className="text-gray-600 mb-4">
                Showcase events where our girls perform and share their stories with the broader community.
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <Clock className="h-4 w-4 mr-1" />
                <span>Quarterly events</span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="h-4 w-4 mr-1" />
                <span>Community venues</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6 font-montserrat text-brave-gray">
            Want to Join Our Events?
          </h3>
          <p className="text-lg max-w-2xl mx-auto mb-8">
            Our events are open to girls in the Manenberg community. Contact us to learn more 
            about participation opportunities and upcoming activities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/about" 
              className="btn-brave inline-block bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded-full transition-all duration-300"
            >
              Learn More About BRAVE
            </a>
            <a 
              href="/programmes" 
              className="btn-brave inline-block bg-white border-2 border-brave-teal text-brave-teal hover:bg-brave-teal hover:text-white font-bold py-3 px-8 rounded-full transition-all duration-300"
            >
              Our Programmes
            </a>
          </div>
        </div>
      </div>
      </div>
      </PageTransitionWrapper>
    </>
  );
};

export default Events;
