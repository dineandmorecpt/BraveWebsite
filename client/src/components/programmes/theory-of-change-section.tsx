const TheoryOfChangeSection = () => {
  const stages = [
    {
      number: 1,
      title: "Access & Support",
      description: "Providing accessible, quality educational resources and support that complement formal schooling"
    },
    {
      number: 2,
      title: "Skills Development",
      description: "Building academic knowledge alongside critical life skills such as communication, leadership, and resilience"
    },
    {
      number: 3,
      title: "Mentorship & Role Models",
      description: "Connecting girls with positive role models who provide guidance and expand what girls see as possible for their futures"
    },
    {
      number: 4,
      title: "Community Engagement",
      description: "Involving families and community in the educational journey, creating a supportive ecosystem for sustained change"
    }
  ];

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray">
          Theory of Change
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <p className="text-lg leading-relaxed mb-8">
            BRAVE's Theory of Change is built on the understanding that educational support must be 
            combined with personal development and community engagement to create lasting impact. 
            We believe that when girls receive holistic support in a safe, affirming environment, 
            they develop the knowledge, skills, and confidence to overcome barriers and achieve 
            their full potential.
          </p>
          
          <div className="relative py-8">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-brave-teal"></div>
            
            {stages.map((stage, index) => (
              <div key={index} className="relative z-10 mb-12 last:mb-0">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-brave-teal flex items-center justify-center text-white font-bold">
                    {stage.number}
                  </div>
                  <h3 className="text-xl font-bold ml-4 font-montserrat">{stage.title}</h3>
                </div>
                <div className="ml-14">
                  <p>{stage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheoryOfChangeSection;
