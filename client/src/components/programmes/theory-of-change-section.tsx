import tableMountainImg from "@assets/table-mountain-hikers-786x516_1771856454718.jpg";
import earthDayImg from "@assets/Earth_Day__1771943333551.jpeg";
import microscopeImg from "@assets/_20220627_121130_1771943503010.jpeg";
import earthDayFlowerImg from "@assets/Earth_Day__1771943515273.jpeg";
import earthDayCaterpillarImg from "@assets/Earth_Day_7_1771943522759.jpeg";
import earthDayFynbosImg from "@assets/Earth_Day_1771943532925.jpeg";
import tableMountainHikersImg from "@assets/table-mountain-hikers-786x516_1771943550495.jpg";
import fynbosGardensImg from "@assets/table-mountain-hikers-786x516_1771943955970.jpg";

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
        
        {/* Daring Disa Section */}
        <div className="mt-16 pt-16 border-t border-gray-200 relative rounded-xl overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${tableMountainImg}')` }}
          />
          <div className="absolute inset-0 bg-white/85" />
          <div className="relative z-10 p-8">
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center font-montserrat text-brave-gray">
            Daring Disa: Girls in Conservation
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="flex items-stretch">
              <img 
                src={earthDayImg} 
                alt="BRAVE girl smelling a Fynbos flower on Earth Day" 
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
            </div>

            <div>
              <div className="bg-white/90 border-2 border-brave-teal p-6 rounded-lg mb-6">
                <h4 className="text-xl font-bold mb-3 font-montserrat text-brave-teal">Impact</h4>
                <p className="text-lg leading-relaxed">
                  Young girls from the Cape Flats are exposed to the wonders of nature and educated around the value of conservation and Fynbos and equipped with the skills needed to advocate for climate justice.
                </p>
              </div>

              <p className="text-lg leading-relaxed mb-6">
                BRAVE Rock Girl continues this work that started in 2021 as our Daring Disa – Girls in Conservation Programme. Three cohorts, a total of 75 girls, have participated in this programme and we have started with the 4th cohort of 20-25 girls. The work evolves to place greater emphasis on advocacy for climate justice and actions that give effect to girls' rights and conservation.
              </p>
              
              <h4 className="text-xl font-bold mb-4 font-montserrat text-brave-teal">Key Outcomes:</h4>
              <div className="space-y-3 mb-6">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-brave-teal flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    1
                  </div>
                  <p>Young girls advocate for climate justice</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-brave-teal flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    2
                  </div>
                  <p>Youth and community members have an appreciation for conservation and Fynbos, and understand the link between conservation and girls' rights</p>
                </div>
              </div>
            </div>
          </div>
            
          <h4 className="text-xl font-bold mb-4 font-montserrat text-brave-teal">Programme Activities:</h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/90 rounded-lg overflow-hidden shadow-md">
              <img src={microscopeImg} alt="BRAVE girl using a microscope during environmental education workshop" className="w-full h-48 object-cover object-top" />
              <div className="p-4">
                <h5 className="font-semibold mb-2">Environmental Education</h5>
                <p className="text-sm">Workshops at Edith Stephens Nature Reserve and Princess Vlei Provincial Heritage Site</p>
              </div>
            </div>
            <div className="bg-white/90 rounded-lg overflow-hidden shadow-md">
              <img src={tableMountainHikersImg} alt="Hikers on Table Mountain overlooking Cape Town" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h5 className="font-semibold mb-2">Conservation Camps</h5>
                <p className="text-sm">3-day environmental education camp in the Cederberg with Cape Leopard Trust</p>
              </div>
            </div>
            <div className="bg-white/90 rounded-lg overflow-hidden shadow-md">
              <img src={earthDayCaterpillarImg} alt="BRAVE girls exploring nature and observing a caterpillar" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h5 className="font-semibold mb-2">Career Exposure</h5>
                <p className="text-sm">Exposure to women in conservation-based careers</p>
              </div>
            </div>
            <div className="bg-white/90 rounded-lg overflow-hidden shadow-md">
              <img src={earthDayFlowerImg} alt="BRAVE girl smelling a Fynbos flower" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h5 className="font-semibold mb-2">Filmmaking Training</h5>
                <p className="text-sm">Production of short films on girls and conservation</p>
              </div>
            </div>
            <div className="bg-white/90 rounded-lg overflow-hidden shadow-md">
              <img src={earthDayFynbosImg} alt="BRAVE girl studying Fynbos plants up close" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h5 className="font-semibold mb-2">Advocacy & Research</h5>
                <p className="text-sm">Research to guide climate justice advocacy work</p>
              </div>
            </div>
            <div className="bg-white/90 rounded-lg overflow-hidden shadow-md">
              <img src={fynbosGardensImg} alt="Fynbos vegetation on Table Mountain with coastal views" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h5 className="font-semibold mb-2">Fynbos Gardens</h5>
                <p className="text-sm">Creation of Fynbos gardens and recycled Safe Space Benches</p>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheoryOfChangeSection;
