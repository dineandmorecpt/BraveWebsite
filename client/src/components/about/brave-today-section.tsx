import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import wellnessPopupImg from "@assets/wellness-popup.jpg";

const BraveTodaySection = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">BRAVE Today</h2>
              <p className="text-lg leading-relaxed mb-6">
                Today, BRAVE operates multiple programs serving hundreds of girls across different 
                age groups in Manenberg. Our comprehensive approach addresses not only academic needs 
                but also personal development, leadership skills, and community engagement.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                We've established strong partnerships with local schools, businesses, and community 
                organizations, creating a robust support network for our girls. Our team includes 
                dedicated educators, mentors, and administrators, many of whom are from Manenberg 
                themselves and serve as powerful role models.
              </p>
              <p className="text-lg leading-relaxed mb-8">
                As we continue to grow, we remain committed to our core values and responsive to the 
                evolving needs of the community. Our success is measured not just in academic 
                achievements, but in the confidence, resilience, and leadership we see developing 
                in each girl who passes through our programs.
              </p>
              
              <div>
                <Link href="/team">
                  <Button className="btn-brave bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded-full">
                    Learn about our team
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="lg:order-first">
              <img 
                src={wellnessPopupImg} 
                alt="BRAVE community members at a wellness popup event showing unity and community engagement" 
                className="w-full h-96 object-cover rounded-lg shadow-xl"
              />
              <p className="text-center text-sm text-gray-600 mt-4 italic">
                BRAVE community members come together for wellness and community outreach activities
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BraveTodaySection;
