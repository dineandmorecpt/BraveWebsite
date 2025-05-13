import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const WhyGirlsSection = () => {
  return (
    <div className="py-16 bg-brave-light-gray">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">Why Girls?</h2>
            <p className="text-lg leading-relaxed mb-6">
              Girls in many communities face unique challenges that can limit their educational 
              opportunities and future prospects. Research shows that when girls receive equal 
              education, entire communities benefit. Yet worldwide, girls are more likely to be 
              excluded from education due to gender bias, early marriage, safety concerns, and 
              economic pressures.
            </p>
            <p className="text-lg leading-relaxed">
              By specifically supporting girls' education, we're addressing these systemic barriers 
              and working toward gender equality. Educated girls marry later, have healthier children, 
              earn more income, and reinvest 90% of it in their families, creating a positive cycle 
              of change that extends beyond individuals to transform communities.
            </p>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">Why Manenberg Girls?</h2>
            <p className="text-lg leading-relaxed mb-6">
              Manenberg, a township in Cape Town, faces significant socioeconomic challenges including 
              high unemployment, gang activity, and limited resources. Girls in this community often 
              encounter additional obstacles to education, including safety concerns, limited role models, 
              and expectations to prioritize household responsibilities over schooling.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              Our programs target Manenberg specifically because we believe in the untapped potential 
              of its young women. By providing safe learning environments, mentorship from successful 
              women, and educational support, we're helping girls develop the confidence and skills to 
              break cycles of poverty and create new possibilities for themselves and their community.
            </p>
            <p className="text-lg leading-relaxed">
              Our deep connection with the Manenberg community allows us to create culturally relevant, 
              responsive programs that address the specific needs of the girls we serve.
            </p>
          </div>
        </div>
        
        <div className="text-center mt-16">
          <Link href="/about">
            <Button className="btn-brave inline-block bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded-full">
              Learn more about us
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WhyGirlsSection;
