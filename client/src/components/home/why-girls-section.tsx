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
          <div className="relative">
            {/* Animated illustration above "Why Focus on Girls" */}
            <div className="flex justify-center mb-8">
              <AnimatedIllustration 
                src={empoweredWoman} 
                alt="Empowered young woman" 
                size="lg" 
                animation="float"
              />
            </div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">
              Why Focus on Girls?
            </h2>
            <p className="text-lg leading-relaxed mb-6">
              Girls and young women face unique challenges that require targeted support and advocacy. Research shows that investing in girls' education and leadership development creates ripple effects that benefit entire communities.
            </p>
            <p className="text-lg leading-relaxed">
              When girls are empowered with education, leadership skills, and safe spaces to grow, they become powerful agents of change who lift up others around them.
            </p>
          </div>
          
          <div className="relative">
            {/* Animated illustration above "Our Approach" */}
            <div className="flex justify-center mb-8">
              <AnimatedIllustration 
                src={dancingGirl} 
                alt="Dancing girl celebrating" 
                size="lg" 
                animation="gentle-sway"
              />
            </div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">
              Our Approach
            </h2>
            <p className="text-lg leading-relaxed mb-6">
              BRAVE Rock Girl takes a holistic approach to youth development, combining education, mentorship, and advocacy training to create confident, capable leaders.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              Our programs are designed to meet young women where they are, providing culturally relevant support that addresses their specific needs and challenges.
            </p>
            <p className="text-lg leading-relaxed">
              Through community partnerships and evidence-based practices, we create sustainable pathways to success for the young women we serve.
            </p>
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