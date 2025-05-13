import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { Link } from "wouter";

const HeroSection = () => {
  return (
    <div className="relative bg-brave-light-gray">
      {/* Hero background image showing students engaged in learning */}
      <div 
        className="h-[60vh] md:h-[70vh] bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1544507888-56d73eb6046e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')", 
          backgroundPosition: "center" 
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white font-montserrat mb-6">
              Empowering Girls Through Education
            </h1>
            <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto">
              Creating opportunities and building confidence for a brighter future
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="#who-we-serve">
                <Button 
                  className="btn-brave bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded-full"
                >
                  Learn More
                </Button>
              </Link>
              <Link href="/donate">
                <Button 
                  variant="outline" 
                  className="btn-brave bg-white text-brave-teal hover:bg-gray-100 font-bold py-3 px-8 rounded-full"
                >
                  Support Our Work
                </Button>
              </Link>
            </div>
            <div className="mt-12">
              <button 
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
    </div>
  );
};

export default HeroSection;
