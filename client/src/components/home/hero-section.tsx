import { Button } from "@/components/ui/button";
import { Play, X } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import AfricanScrollAnimation from "@/components/ui/african-scroll-animation";
import UbuntuCircleAnimation from "@/components/ui/ubuntu-circle-animation";
import homeBgImage from "@assets/home-hero-bg.jpg";

const HeroSection = () => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setImageLoaded(true);
    img.src = homeBgImage;
  }, []);

  return (
    <div className="relative bg-brave-light-gray">
      {/* Hero background image showing BRAVE participants in authentic group discussion */}
      <div 
        className={`h-[60vh] md:h-[70vh] bg-cover bg-center transition-all duration-500 ${
          imageLoaded ? 'bg-gray-200' : 'bg-gradient-to-r from-brave-teal to-brave-teal-dark'
        }`}
        style={{ 
          backgroundImage: imageLoaded ? `url('${homeBgImage}')` : 'none', 
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center relative">
            {/* Ubuntu Circle Animation - positioned as background element */}
            <div className="absolute top-4 right-4 md:top-8 md:right-8">
              <UbuntuCircleAnimation size="large" className="opacity-30" />
            </div>
            <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8">
              <UbuntuCircleAnimation size="medium" className="opacity-40" />
            </div>
            
            <AfricanScrollAnimation animation="ubuntu-reveal" delay={300}>
              <h1 className="text-4xl md:text-6xl font-bold text-white font-montserrat mb-6 african-float">
                <span className="text-sa-gold mzansi-wave">Ubuntu</span> Through Education
              </h1>
            </AfricanScrollAnimation>
            
            <AfricanScrollAnimation animation="fadeInUp" delay={600}>
              <p className="text-xl md:text-2xl text-white mb-4 max-w-3xl mx-auto">
                Empowering young women in the Mother City to lead with courage
              </p>
            </AfricanScrollAnimation>
            
            <AfricanScrollAnimation animation="slideInLeft" delay={900}>
              <p className="text-lg text-sa-gold mb-8 font-medium african-float">
                "Umuntu ngumuntu ngabantu" - I am because we are
              </p>
            </AfricanScrollAnimation>
            <AfricanScrollAnimation animation="scaleIn" delay={1200}>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="#who-we-serve">
                  <Button 
                    className="btn-brave mzansi-gradient hover:opacity-90 text-white font-bold py-3 px-8 rounded-full border-2 border-sa-gold transition-all mzansi-wave"
                  >
                    Discover Our Ubuntu
                  </Button>
                </Link>
                <Link href="/donate">
                  <Button 
                    variant="outline" 
                    className="btn-brave bg-white text-sa-green hover:bg-sa-gold hover:text-white font-bold py-3 px-8 rounded-full border-2 border-sa-gold transition-all african-float"
                  >
                    Join the Movement
                  </Button>
                </Link>
              </div>
            </AfricanScrollAnimation>
            <div className="mt-12">
              <button 
                onClick={() => setIsVideoModalOpen(true)}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-4 transition duration-300 text-white"
                aria-label="Play video"
              >
                <Play className="h-5 w-5" />
              </button>
              <p className="text-white mt-2">Watch our story</p>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
              <h3 className="text-xl font-bold font-montserrat text-brave-gray">
                Watch Our Story
              </h3>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="relative w-full h-0 pb-[56.25%]"> {/* 16:9 aspect ratio */}
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/BPxpXvaCf28?autoplay=1"
                title="BRAVE Foundation Story"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSection;
