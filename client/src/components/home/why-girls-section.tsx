import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import AnimatedIllustration from "@/components/common/animated-illustration";
import empoweredWoman from "@assets/generated_images/Empowered_young_African_woman_69ac71d9.png";
import dancingGirl from "@assets/generated_images/Dancing_girl_celebration_illustration_f53ac5cd.png";

const WhyGirlsSection = () => {
  return (
    <div className="py-16 bg-brave-light-gray">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="relative group cursor-pointer">
            {/* Animated illustration with overlay text on hover */}
            <div className="relative flex justify-center mb-8">
              <AnimatedIllustration 
                src={empoweredWoman} 
                alt="Empowered young woman" 
                size="lg" 
                animation="float"
              />
              
              {/* Hover overlay with text content */}
              <div className="absolute inset-0 bg-black bg-opacity-75 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-lg flex flex-col justify-center p-6 text-white">
                <h3 className="text-xl font-bold mb-4 font-montserrat text-center">
                  Why Focus on Girls?
                </h3>
                <p className="text-sm leading-relaxed mb-3 text-center">
                  Girls and young women face unique challenges that require targeted support and advocacy. Research shows that investing in girls' education and leadership development creates ripple effects that benefit entire communities.
                </p>
                <p className="text-sm leading-relaxed text-center">
                  When girls are empowered with education, leadership skills, and safe spaces to grow, they become powerful agents of change who lift up others around them.
                </p>
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">
              Why Focus on Girls?
            </h2>
            {/* Hidden text - only visible as hint */}
            <div className="text-center text-brave-teal font-medium italic">
              Hover over the image to learn more
            </div>
          </div>
          
          <div className="relative group cursor-pointer">
            {/* Animated illustration with overlay text on hover */}
            <div className="relative flex justify-center mb-8">
              <AnimatedIllustration 
                src={dancingGirl} 
                alt="Dancing girl celebrating" 
                size="lg" 
                animation="gentle-sway"
              />
              
              {/* Hover overlay with text content */}
              <div className="absolute inset-0 bg-black bg-opacity-75 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-lg flex flex-col justify-center p-6 text-white">
                <h3 className="text-xl font-bold mb-4 font-montserrat text-center">
                  Our Approach
                </h3>
                <p className="text-sm leading-relaxed mb-3 text-center">
                  BRAVE Rock Girl takes a holistic approach to youth development, combining education, mentorship, and advocacy training to create confident, capable leaders.
                </p>
                <p className="text-sm leading-relaxed mb-3 text-center">
                  Our programs are designed to meet young women where they are, providing culturally relevant support that addresses their specific needs and challenges.
                </p>
                <p className="text-sm leading-relaxed text-center">
                  Through community partnerships and evidence-based practices, we create sustainable pathways to success for the young women we serve.
                </p>
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">
              Our Approach
            </h2>
            {/* Hidden text - only visible as hint */}
            <div className="text-center text-brave-teal font-medium italic">
              Hover over the image to learn more
            </div>
          </div>
        </div>
        
        <div className="text-center mt-16">
          <Link href="/about">
            <Button className="bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded transition-all">
              Learn About Our Work
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WhyGirlsSection;