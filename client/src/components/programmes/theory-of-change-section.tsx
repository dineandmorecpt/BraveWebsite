const TheoryOfChangeSection = () => {
  const outcomes = [
    "Girls have increased emotional intelligence (resilience, self-awareness, confidence, self-esteem)",
    "Girls fill leadership positions (within workshops, schools and communities)",
    "Improved community-based support network for Brave Rock Girl",
    "Girls have increased commitment to the programme",
    "Girls feel supported by a sisterhood (including BRAVE Rock Girl team)",
    "Girls are confident to advocate for the rights of girls"
  ];

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray">
          Champions of Change: Theory of Change
        </h2>
        
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center">
            <div className="bg-brave-light-gray p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 font-montserrat text-brave-teal">Impact</h3>
              <p className="text-lg leading-relaxed">
                Young girls and femme-bodies in the Cape Flats have increased resilience, self-esteem, and sisterhood as well as increased agency to advocate for girls' rights.
              </p>
            </div>
          </div>
          
          <div className="mb-12">
            <p className="text-lg leading-relaxed mb-8">
              We are building on the work done over the past four years which has laid the foundation for the 96 Junior Girls to understand themselves and the social challenges they face. BRAVE Rock Girl will work towards achieving this impact through realising these six outcomes:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {outcomes.map((outcome, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-brave-teal flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-base leading-relaxed">{outcome}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheoryOfChangeSection;
