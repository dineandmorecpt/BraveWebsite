import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import AnimatedIllustration from "@/components/common/animated-illustration";
import empoweredWoman from "@assets/generated_images/Empowered_young_African_woman_69ac71d9.png";
import dancingGirl from "@assets/generated_images/Dancing_girl_celebration_illustration_f53ac5cd.png";
import { useState } from "react";

const WhyGirlsSection = () => {
  const [flippedCard1, setFlippedCard1] = useState(false);
  const [flippedCard2, setFlippedCard2] = useState(false);

  return (
    <div className="py-16 bg-brave-light-gray">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="relative cursor-pointer">
            {/* Flip card container */}
            <div className="relative flex justify-center mb-8 h-96 perspective-1000" onClick={() => setFlippedCard1(!flippedCard1)}>
              <div className={`relative w-full max-w-md h-full transform-style-preserve-3d transition-transform duration-700 ${flippedCard1 ? 'rotate-y-180' : ''}`}>
                {/* Front side - Image */}
                <div className="absolute inset-0 w-full h-full backface-hidden flex items-center justify-center">
                  <AnimatedIllustration 
                    src={empoweredWoman} 
                    alt="Empowered young woman" 
                    size="lg" 
                    animation="float"
                    className="transform scale-125"
                  />
                </div>
                
                {/* Back side - Text content */}
                <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-brave-teal to-brave-teal-dark rounded-lg flex flex-col justify-center p-6 text-white shadow-xl">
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
            </div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray text-center">
              Why Focus on Girls?
            </h2>
            {/* Hint text */}
            <div className="text-center text-brave-teal font-medium italic">
              Click on the image to flip and learn more
            </div>
          </div>
          
          <div className="relative cursor-pointer">
            {/* Flip card container */}
            <div className="relative flex justify-center mb-8 h-96 perspective-1000" onClick={() => setFlippedCard2(!flippedCard2)}>
              <div className={`relative w-full max-w-md h-full transform-style-preserve-3d transition-transform duration-700 ${flippedCard2 ? 'rotate-y-180' : ''}`}>
                {/* Front side - Image */}
                <div className="absolute inset-0 w-full h-full backface-hidden flex items-center justify-center">
                  <AnimatedIllustration 
                    src={dancingGirl} 
                    alt="Dancing girl celebrating" 
                    size="lg" 
                    animation="gentle-sway"
                    className="transform scale-125"
                  />
                </div>
                
                {/* Back side - Text content */}
                <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-brave-orange to-brave-teal rounded-lg flex flex-col justify-center p-6 text-white shadow-xl">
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
            </div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray text-center">
              Our Approach
            </h2>
            {/* Hint text */}
            <div className="text-center text-brave-teal font-medium italic">
              Click on the image to flip and learn more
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