import { Helmet } from 'react-helmet';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Heart, Gift, Users, Monitor, Wallet } from "lucide-react";
import AnimatedIllustration from "@/components/common/animated-illustration";
import donateBgImage from "@assets/donate-hero-bg.jpg";
import portrait3 from "@assets/portrait-3.jpg";
import portrait5 from "@assets/portrait-5.jpg";

// BRAVE impact photos
import impactStory from "@assets/portrait-1.jpg";
import communitySupport from "@assets/group-portrait.jpg";

const Donate = () => {
  const [flippedEft, setFlippedEft] = useState(false);
  const [flippedInKind, setFlippedInKind] = useState(false);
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
      
      <div className="relative">
      {/* Hero Section */}
      <div className="relative bg-brave-light-gray">
        <div 
          className="h-[40vh] bg-cover bg-center" 
          style={{ 
            backgroundImage: `url('${donateBgImage}')` 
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
      
      {/* Floating BRAVE impact photos */}
      <div className="absolute top-[60vh] right-8 hidden xl:block">
        <AnimatedIllustration 
          src={impactStory} 
          alt="BRAVE girl showcasing transformation through education" 
          size="sm" 
          animation="float"
        />
      </div>
      
      {/* Main Content */}
      <div className="py-16 bg-white relative">
        <div className="absolute top-32 left-12 hidden lg:block z-10">
          <AnimatedIllustration 
            src="/attached_assets/generated_images/cartoon_girl_with_computer_a04e3ae0.png" 
            alt="Cartoon BRAVE girl learning and growing" 
            size="md" 
            animation="celebration"
          />
        </div>
        
        <div className="absolute top-[150vh] right-8 hidden lg:block z-10">
          <AnimatedIllustration 
            src="/attached_assets/generated_images/cartoon_girl_celebrating_victory_f01b0206.png" 
            alt="Cartoon BRAVE girl showing transformation through education" 
            size="sm" 
            animation="dynamic-dance"
          />
        </div>
        
        <div className="absolute top-[250vh] left-4 hidden lg:block z-10">
          <AnimatedIllustration 
            src="/attached_assets/generated_images/cartoon_superhero_girl_pose_c31a5d07.png" 
            alt="Cartoon BRAVE girl empowered by community support" 
            size="md" 
            animation="excited-bounce"
          />
        </div>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Donation Options Section */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold mb-12 font-montserrat text-brave-gray text-center">Choose Your Way to Give</h2>
              
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
                {/* EFT Donation Card */}
                <div className="relative cursor-pointer perspective-1000" onClick={() => setFlippedEft(!flippedEft)}>
                  <div className={`relative h-80 transform-style-preserve-3d transition-transform duration-700 ${flippedEft ? 'rotate-y-180' : ''}`}>
                    {/* Front side */}
                    <div className="absolute inset-0 w-full h-full backface-hidden">
                      <div className="h-full bg-gradient-to-br from-brave-teal to-brave-teal-dark rounded-2xl flex flex-col items-center justify-center text-white shadow-xl p-8">
                        <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-6">
                          <Monitor className="h-12 w-12 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold font-montserrat mb-4">EFT DONATION</h3>
                        <p className="text-center text-lg opacity-90">Electronic bank transfer</p>
                        <div className="mt-4 text-sm opacity-75">Click to learn more</div>
                      </div>
                    </div>
                    
                    {/* Back side */}
                    <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180">
                      <div className="h-full bg-white border-2 border-brave-teal rounded-2xl flex flex-col justify-center p-8 shadow-xl">
                        <h3 className="text-xl font-bold font-montserrat text-brave-teal mb-4 text-center">EFT Bank Transfer</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <strong>Bank:</strong> Nedbank
                          </div>
                          <div>
                            <strong>Branch:</strong> Sea Point
                          </div>
                          <div>
                            <strong>Account Name:</strong> Brave Rock Girl 168-667 NPO
                          </div>
                          <div>
                            <strong>Account Number:</strong> 120 8988 824
                          </div>
                          <div>
                            <strong>Branch Code:</strong> 198765
                          </div>
                          <div>
                            <strong>Swift Code:</strong> NEDSZAJJ
                          </div>
                          <div>
                            <strong>Reference:</strong> Your name + "Donation"
                          </div>
                        </div>
                        <div className="mt-4 text-xs text-gray-600 text-center">
                          Please email proof of payment to info@bravesa.org.za
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* In-Kind Donation Card */}
                <div className="relative cursor-pointer perspective-1000" onClick={() => setFlippedInKind(!flippedInKind)}>
                  <div className={`relative h-80 transform-style-preserve-3d transition-transform duration-700 ${flippedInKind ? 'rotate-y-180' : ''}`}>
                    {/* Front side */}
                    <div className="absolute inset-0 w-full h-full backface-hidden">
                      <div className="h-full bg-gradient-to-br from-brave-orange to-brave-teal rounded-2xl flex flex-col items-center justify-center text-white shadow-xl p-8">
                        <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-6">
                          <Wallet className="h-12 w-12 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold font-montserrat mb-4 text-center">MAKE AN IN KIND DONATION</h3>
                        <p className="text-center text-lg opacity-90">Goods and services</p>
                        <div className="mt-4 text-sm opacity-75">Click to learn more</div>
                      </div>
                    </div>
                    
                    {/* Back side */}
                    <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180">
                      <div className="h-full bg-white border-2 border-brave-orange rounded-2xl flex flex-col justify-center p-8 shadow-xl">
                        <h3 className="text-xl font-bold font-montserrat text-brave-orange mb-4 text-center">In-Kind Donations</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <strong>Educational Supplies:</strong> Books, stationery, laptops
                          </div>
                          <div>
                            <strong>Program Materials:</strong> Art supplies, sports equipment
                          </div>
                          <div>
                            <strong>Professional Services:</strong> Legal, accounting, counseling
                          </div>
                          <div>
                            <strong>Transportation:</strong> Vehicle donations or fuel vouchers
                          </div>
                          <div>
                            <strong>Venue Space:</strong> Meeting rooms, event spaces
                          </div>
                        </div>
                        <div className="mt-4 text-xs text-gray-600 text-center">
                          Contact us to discuss your in-kind contribution
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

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
            
            {/* How to Support Us Section */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold mb-8 font-montserrat text-center text-brave-gray">How to Support Us</h3>
              
              {/* General vs Programme-Specific Donations */}
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="bg-brave-light-gray p-6 rounded-lg">
                  <h4 className="text-xl font-bold mb-4 font-montserrat text-brave-teal">General Donation</h4>
                  <p className="mb-4">
                    Support BRAVE's overall mission and allow us to allocate funds where they're needed most across all our programmes and activities.
                  </p>
                  <div className="space-y-2 text-sm">
                    <p><strong>Suggested amounts:</strong></p>
                    <p>• R500 / $30 - Monthly support</p>
                    <p>• R1,200 / $75 - Quarterly support</p>
                    <p>• R5,000 / $300 - Annual support</p>
                  </div>
                </div>
                
                <div className="bg-white border-2 border-brave-teal p-6 rounded-lg">
                  <h4 className="text-xl font-bold mb-4 font-montserrat text-brave-teal">Programme-Specific Support</h4>
                  <p className="mb-4">
                    Choose to support specific programmes that resonate with you and see direct impact in those areas.
                  </p>
                  <div className="space-y-3">
                    <div className="border-l-4 border-brave-teal pl-3">
                      <p className="font-semibold">Radical Meet-Ups</p>
                      <p className="text-sm">R2,000 / $120 - Sponsors one Friday session</p>
                    </div>
                    <div className="border-l-4 border-brave-teal pl-3">
                      <p className="font-semibold">Daring Disa Conservation</p>
                      <p className="text-sm">R8,000 / $500 - Sponsors one camp experience</p>
                    </div>
                    <div className="border-l-4 border-brave-teal pl-3">
                      <p className="font-semibold">Care Packages</p>
                      <p className="text-sm">R300 / $20 - Sponsors one girl's monthly supplies</p>
                    </div>
                    <div className="border-l-4 border-brave-teal pl-3">
                      <p className="font-semibold">Mental Health Support</p>
                      <p className="text-sm">R1,500 / $90 - Sponsors counselling sessions</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Payment Methods */}
              <div className="bg-white border border-gray-200 p-6 rounded-lg mb-12">
                <h4 className="text-xl font-bold mb-4 font-montserrat text-brave-teal">Different Payment Methods</h4>
                <p className="mb-6">We accept various payment methods to make donating convenient for supporters worldwide:</p>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-brave-teal rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-white font-bold">💳</span>
                    </div>
                    <h5 className="font-semibold mb-2">Credit/Debit Cards</h5>
                    <p className="text-sm text-gray-600">Visa, Mastercard, American Express</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-brave-teal rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-white font-bold">🏦</span>
                    </div>
                    <h5 className="font-semibold mb-2">Bank Transfer</h5>
                    <p className="text-sm text-gray-600">Direct deposit to BRAVE account</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-brave-teal rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-white font-bold">📱</span>
                    </div>
                    <h5 className="font-semibold mb-2">Mobile Payments</h5>
                    <p className="text-sm text-gray-600">PayPal, mobile banking apps</p>
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-600 mb-4">
                    All online payments are processed securely. We're currently setting up our online donation system.
                  </p>
                  <Button className="bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded-full">
                    Donate Now (Coming Soon)
                  </Button>
                </div>
              </div>
              
              {/* Annual Reports Section */}
              <div className="bg-brave-light-gray p-6 rounded-lg">
                <h4 className="text-xl font-bold mb-4 font-montserrat text-brave-teal">Annual Reports</h4>
                <p className="mb-4">
                  Download our annual reports to see detailed information about our impact, financial transparency, and programme outcomes.
                </p>
                
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="mb-4 md:mb-0">
                    <p className="font-semibold">2023 Annual Report</p>
                    <p className="text-sm text-gray-600">
                      Comprehensive overview of programmes, impact stories, and financial statements
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    className="border-brave-teal text-brave-teal hover:bg-brave-teal hover:text-white"
                  >
                    Download PDF (Coming Soon)
                  </Button>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-300">
                  <p className="text-sm text-gray-600">
                    Previous annual reports available upon request. Contact us at info@bravesa.org.za
                  </p>
                </div>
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
              <p className="text-brave-teal">info@bravesa.org.za</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default Donate;
