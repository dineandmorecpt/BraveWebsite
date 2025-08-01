import { Helmet } from 'react-helmet';
import { Button } from "@/components/ui/button";
import { Heart, Gift, Users } from "lucide-react";
import portrait3 from "@assets/portrait-3.jpg";
import portrait5 from "@assets/portrait-5.jpg";

const Donate = () => {
  return (
    <>
      <Helmet>
        <title>Donate to BRAVE | Support Girls' Education in Manenberg</title>
        <meta 
          name="description" 
          content="Support BRAVE Foundation's mission to empower girls in Manenberg through education, mentorship, and community engagement."
        />
        <meta property="og:title" content="Donate to BRAVE | Support Girls' Education in Manenberg" />
        <meta property="og:description" content="Support BRAVE Foundation's mission to empower girls in Manenberg through education, mentorship, and community engagement." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org/donate" />
      </Helmet>
      
      {/* Hero Section */}
      <div className="relative bg-brave-light-gray">
        <div 
          className="h-[40vh] bg-cover bg-center" 
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600')" 
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-white font-montserrat mb-6">Support Our Work</h1>
              <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto">
                Your contribution helps us empower girls through education and mentorship
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold mb-6 font-montserrat text-brave-gray">How Your Donation Helps</h2>
              <p className="text-lg mb-6">
                BRAVE is a registered South African NPO that empowers girls living in some of the most 
                challenging communities in Africa. Through our programs, we create girl leaders who are 
                educated, resilient, safe, and empowered.
              </p>
              <p className="text-lg">
                Your support enables us to continue our work and expand our capacity to reach 
                more girls and their families.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-brave-light-gray p-6 rounded-lg text-center">
                <div className="w-16 h-16 bg-brave-teal rounded-full flex items-center justify-center mx-auto mb-4">
                  <Gift className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-montserrat">Program Supplies</h3>
                <p>
                  Supplies, transportation, and equipment needed for our educational road trips and programs
                </p>
              </div>
              
              <div className="bg-brave-light-gray p-6 rounded-lg text-center">
                <div className="w-16 h-16 bg-brave-teal rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-montserrat">Staff & Training</h3>
                <p>
                  Training for girls as youth reporters and hiring of full-time social workers to support our participants
                </p>
              </div>
              
              <div className="bg-brave-light-gray p-6 rounded-lg text-center">
                <div className="w-16 h-16 bg-brave-teal rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-montserrat">Scholarships</h3>
                <p>
                  Scholarships for girls to pursue tertiary degrees in conservation, law, medicine, design, and business
                </p>
              </div>
            </div>
            
            <div className="bg-brave-light-gray p-8 rounded-lg mb-12">
              <h3 className="text-2xl font-bold mb-4 font-montserrat text-center">Donation Options Coming Soon</h3>
              <p className="text-center mb-8">
                We're currently updating our donation system. Please check back soon for more ways to contribute.
              </p>
              <div className="text-center">
                <Button className="btn-brave bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded-full">
                  Sign Up for Updates
                </Button>
              </div>
            </div>
            
            {/* Meet Our Impact Section */}
            <div className="py-16 bg-white">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-6 font-montserrat text-brave-gray">Meet Our Impact</h2>
                <p className="text-lg max-w-3xl mx-auto">
                  Your donations support real girls with real dreams. See the confidence and 
                  leadership your contributions help build in our community.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="text-center">
                  <img 
                    src={portrait3} 
                    alt="BRAVE participants working together in unity" 
                    className="w-full h-80 object-cover rounded-lg shadow-lg mb-4"
                  />
                  <h3 className="font-semibold text-lg mb-2">Together We Rise</h3>
                  <p className="text-gray-600">
                    Your support helps girls build strong friendships and collaborative skills 
                    that last a lifetime.
                  </p>
                </div>
                
                <div className="text-center">
                  <img 
                    src={portrait5} 
                    alt="BRAVE participant showing confident leadership" 
                    className="w-full h-80 object-cover rounded-lg shadow-lg mb-4"
                  />
                  <h3 className="font-semibold text-lg mb-2">Confident Leaders</h3>
                  <p className="text-gray-600">
                    With your help, we develop strong, confident young women ready to 
                    lead positive change in their communities.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-lg font-semibold mb-2">For donation inquiries, please contact:</p>
              <p className="text-brave-teal">donations@bravefoundation.org</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Donate;
