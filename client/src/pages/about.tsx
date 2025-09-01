import AboutHeroSection from "@/components/about/about-hero-section";
import OriginStorySection from "@/components/about/origin-story-section";
import BraveTodaySection from "@/components/about/brave-today-section";
import ValuesMandateSection from "@/components/about/values-mandate-section";
import PolaroidTimeline from "@/components/about/polaroid-timeline";
import PageTransitionWrapper from "@/components/ui/page-transition-wrapper";
import AnimatedIllustration from "@/components/common/animated-illustration";
import { Helmet } from 'react-helmet';

// Authentic BRAVE photos
import awardsCeremony from "@assets/portrait-4.jpg";
import teamWork from "@assets/portrait-6.jpg";
import swimming from "@assets/portrait-2.jpg";
import leadershipMoment from "@assets/portrait-3.jpg";

// Image imports
import groupPortrait from "@assets/group-portrait.jpg";
import portrait1 from "@assets/portrait-1.jpg";
import portrait2 from "@assets/portrait-2.jpg";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us - BRAVE Foundation</title>
        <meta name="description" content="Learn about BRAVE Foundation's mission to empower girls through education in Manenberg, Cape Town. Discover our journey, values, and commitment to creating change." />
        <meta property="og:title" content="About BRAVE Foundation - Empowering Girls Through Education" />
        <meta property="og:description" content="Since 2011, BRAVE has been transforming lives through education, leadership development, and community empowerment in Manenberg, Cape Town." />
        <meta property="og:image" content={groupPortrait} />
        <meta property="og:url" content="https://brave.repl.co/about" />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <PageTransitionWrapper location="/about">
        <div className="relative">
          <AboutHeroSection />
          
          {/* Floating BRAVE cartoon illustrations throughout About page */}
          <div className="absolute top-[80vh] right-8 hidden lg:block z-10">
            <AnimatedIllustration 
              src="/attached_assets/generated_images/cartoon_girl_celebrating_victory_f01b0206.png" 
              alt="Cartoon BRAVE girl celebrating achievements" 
              size="md" 
              animation="celebration"
            />
          </div>
          
          <OriginStorySection />
          
          <div className="absolute top-[120vh] left-8 hidden lg:block z-10">
            <AnimatedIllustration 
              src="/attached_assets/generated_images/cartoon_superhero_girl_pose_c31a5d07.png" 
              alt="Cartoon BRAVE girl in empowering leadership pose" 
              size="md" 
              animation="excited-bounce"
            />
          </div>
          
          <div className="absolute top-[160vh] right-4 hidden lg:block z-10">
            <AnimatedIllustration 
              src="/attached_assets/generated_images/cartoon_brave_girl_dancing_814b07f8.png" 
              alt="Cartoon BRAVE girl expressing creativity through dance" 
              size="sm" 
              animation="dynamic-dance"
            />
          </div>
          

        
        {/* Our Foundation Section */}
        <div className="py-16 bg-brave-light-gray relative">
          <div className="absolute top-16 right-16 hidden xl:block">
            <AnimatedIllustration 
              src={swimming} 
              alt="BRAVE swimming activity promoting wellness" 
              size="sm" 
              animation="float"
            />
          </div>
          
          <div className="absolute top-20 left-16 hidden lg:block z-10">
            <AnimatedIllustration 
              src="/attached_assets/generated_images/cartoon_girl_reading_book_8c9a1102.png" 
              alt="Cartoon BRAVE girl focused on learning and growth" 
              size="md" 
              animation="celebration"
            />
          </div>
          
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-montserrat text-brave-gray">Our Foundation</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                <div className="text-center md:col-span-1">
                  <img 
                    src={portrait1} 
                    alt="BRAVE girl showing strength and determination" 
                    className="w-full h-80 object-cover rounded-lg shadow-lg mb-4"
                  />
                  <h3 className="font-semibold text-lg">Empowerment</h3>
                  <p className="text-gray-600">Building confidence and leadership skills in every young woman we serve.</p>
                </div>
                
                <div className="text-center md:col-span-1">
                  <img 
                    src={portrait2} 
                    alt="BRAVE participant demonstrating leadership and growth" 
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
        
        {/* BRAVE Journey Photo Album Timeline Section */}
        <PolaroidTimeline />
        
        {/* Becoming Girl-Led Section */}
        <div 
          className="py-16 relative bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/attached_assets/image_1756714179314.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-white bg-opacity-50"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center font-montserrat text-brave-gray">Becoming Girl-Led</h2>
              <p className="text-lg leading-relaxed">
                Since mid-2019, Brave Rock Girl has been training Senior Leaders and three in particular to lead the organization with the aim to become a truly Girl-Led organization. A small team of experienced staff work alongside the Senior Leaders providing mentorship and on-the-job training for them whilst fulfilling their professional roles. The three full-time Senior Leaders together with 4 interns and the support team comprising Innovations Officer, Social Worker and Accountant implement the BRAVE programmes. These young women work with 96 adolescent girls from Manenberg providing personal and leadership development workshops, environmental education, access to mental health support and exposure to new experiences. In addition, they facilitate the production of social media content by the girls.
              </p>
            </div>
          </div>
        </div>
        
        <div className="absolute top-[250vh] left-12 hidden xl:block">
          <AnimatedIllustration 
            src={leadershipMoment} 
            alt="BRAVE leadership development in action" 
            size="md" 
            animation="dynamic-dance"
          />
        </div>
        
        <BraveTodaySection />
        <ValuesMandateSection />
        </div>
      </PageTransitionWrapper>
    </>
  );
};

export default About;