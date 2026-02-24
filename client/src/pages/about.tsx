import AboutHeroSection from "@/components/about/about-hero-section";
import OriginStorySection from "@/components/about/origin-story-section";
import BraveTodaySection from "@/components/about/brave-today-section";
import ValuesMandateSection from "@/components/about/values-mandate-section";
import PolaroidTimeline from "@/components/about/polaroid-timeline";
import PageTransitionWrapper from "@/components/ui/page-transition-wrapper";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

import { Helmet } from 'react-helmet';

// Authentic BRAVE photos
import awardsCeremony from "@assets/portrait-4.jpg";
import teamWork from "@assets/portrait-6.jpg";
import swimming from "@assets/portrait-2.jpg";
import leadershipMoment from "@assets/portrait-3.jpg";

// Image imports
import groupPortrait from "@assets/group-portrait.jpg";
import wellnessPopupImg from "@assets/wellness-popup.jpg";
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
          

          
          <OriginStorySection />
          

          

        
        {/* Our Foundation Section */}
        <div className="py-16 bg-brave-light-gray relative">

          

          
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-montserrat text-brave-gray">Our Foundation</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                <div className="text-center md:col-span-1">
                  <img 
                    src={portrait1} 
                    alt="BRAVE girl showing strength and determination" 
                    className="w-full h-80 object-cover object-top rounded-lg shadow-lg mb-4"
                  />
                  <h3 className="font-semibold text-lg">Empowerment</h3>
                  <p className="text-gray-600">Building confidence and leadership skills in every young woman we serve.</p>
                </div>
                
                <div className="text-center md:col-span-1">
                  <img 
                    src={portrait2} 
                    alt="BRAVE participant demonstrating leadership and growth" 
                    className="w-full h-80 object-cover object-top rounded-lg shadow-lg mb-4"
                  />
                  <h3 className="font-semibold text-lg">Positive Mindset</h3>
                  <p className="text-gray-600">Focus on the good - a motto that guides our community.</p>
                </div>
                
                <div className="text-center md:col-span-1">
                  <img 
                    src={wellnessPopupImg} 
                    alt="BRAVE community group showing unity and joy" 
                    className="w-full h-80 object-cover object-top rounded-lg shadow-lg mb-4"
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto items-center">
              
              {/* Text Content - Left Side */}
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-brave-gray">Road Trips</h2>
                <p className="text-lg leading-relaxed text-gray-700">
                  BRAVE conducted eight road trips between 2015 and 2019 across South Africa, Kenya, Tanzania and the United States. The road trips were designed to connect girls across borders, inspire political participation and advocate for girls and the conditions girls face around the world.
                </p>
              </div>

              {/* Image - Right Side */}
              <div className="relative">
                <img 
                  src="/attached_assets/Screenshot 2025-10-14 at 10.06.13_1760429354384.png" 
                  alt="BRAVE girls on road trip bus" 
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
            </div>
            
            {/* Video Buttons */}
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Dialog>
                <DialogTrigger asChild>
                  <button className="inline-flex items-center gap-2 px-8 py-4 bg-brave-teal hover:bg-brave-teal/90 text-white font-semibold rounded-lg transition-colors shadow-lg">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    Watch 2017 Road Trip Video
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-5xl w-full">
                  <DialogHeader>
                    <DialogTitle>BRAVE Road Trips Montage 2017</DialogTitle>
                  </DialogHeader>
                  <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                    <iframe 
                      src="https://player.vimeo.com/video/274092052?app_id=122963" 
                      className="absolute top-0 left-0 w-full h-full rounded-lg"
                      frameBorder="0" 
                      title="BRAVE Road Trips Montage 2017" 
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <button className="inline-flex items-center gap-2 px-8 py-4 bg-brave-teal hover:bg-brave-teal/90 text-white font-semibold rounded-lg transition-colors shadow-lg">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    Watch 2018 Road Trip Video
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-5xl w-full">
                  <DialogHeader>
                    <DialogTitle>BRAVE Road Trip 2018</DialogTitle>
                  </DialogHeader>
                  <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                    <iframe 
                      src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Ffacebook%2Fvideos%2F2451719784900900%2F&show_text=false&width=734" 
                      className="absolute top-0 left-0 w-full h-full rounded-lg"
                      frameBorder="0" 
                      title="BRAVE Road Trip 2018" 
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
        
        {/* BRAVE Journey Photo Album Timeline Section */}
        <PolaroidTimeline />
        
        {/* Becoming Girl-Led Section */}
        <div className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto items-center">
              
              {/* Text Content - Left Side */}
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-brave-gray">
                  Becoming Girl-Led
                </h2>
                <p className="text-lg leading-relaxed text-gray-700">
                  Since mid-2019, Brave Rock Girl has been training Senior Leaders and three in particular to lead the organization with the aim to become a truly Girl-Led organization. A small team of experienced staff work alongside the Senior Leaders providing mentorship and on-the-job training for them whilst fulfilling their professional roles.
                </p>
                <p className="text-lg leading-relaxed text-gray-700">
                  The three full-time Senior Leaders together with 4 interns and the support team comprising Innovations Officer, Social Worker and Accountant implement the BRAVE programmes. These young women work with 96 adolescent girls from Manenberg providing personal and leadership development workshops, environmental education, access to mental health support and exposure to new experiences. In addition, they facilitate the production of social media content by the girls.
                </p>
              </div>

              {/* Background Image - Right Side */}
              <div className="relative">
                <div 
                  className="h-96 lg:h-[500px] bg-cover bg-center bg-no-repeat rounded-lg shadow-lg"
                  style={{
                    backgroundImage: `url('/attached_assets/image_1756714179314.png')`,
                    backgroundPosition: 'center 30%'
                  }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg"></div>
                </div>
              </div>

            </div>
          </div>
        </div>
        

        
        <BraveTodaySection />
        <ValuesMandateSection />
        </div>
      </PageTransitionWrapper>
    </>
  );
};

export default About;