import { Users, Shield, Award, Check, Heart, Target, Eye } from "lucide-react";
import { useState, useEffect } from "react";

const ValuesMandateSection = () => {
  const [currentValue, setCurrentValue] = useState(0);
  const values = [
    {
      icon: <Users className="text-white text-2xl" />,
      title: "Girl-led organisation",
      description: "We believe that girls can lead and therefore we are committed to seeing girls and young women lead Brave Rock Girl"
    },
    {
      icon: <Shield className="text-white text-2xl" />,
      title: "Integrity",
      description: "Acting with honesty and independence of mind in the best interest of the organisation and all its stakeholders"
    },
    {
      icon: <Award className="text-white text-2xl" />,
      title: "Competence",
      description: "Having the knowledge and skills required for governing the organisation effectively"
    },
    {
      icon: <Heart className="text-white text-2xl" />,
      title: "Bravery",
      description: "Having the courage to act bravely and face our fears"
    },
    {
      icon: <Target className="text-white text-2xl" />,
      title: "Inclusivity",
      description: "There is space for marginalized people in our organisation"
    },
    {
      icon: <Eye className="text-white text-2xl" />,
      title: "Respect",
      description: "Acknowledge the intrinsic dignity and worth of each person"
    }
  ];

  const mandatePoints = [
    "Advocating for the rights of girls and young women to inform policy-creation that will enable real change and justice for them",
    "Educating girls on their own health, expressing themselves through writing and conversation",
    "Exposing girls to new experiences and people",
    "Supporting girls by building a sisterhood and supporting their needs"
  ];

  // Auto-advance values every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentValue((prev) => (prev + 1) % values.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [values.length]);

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Vision and Mission Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 font-montserrat text-brave-gray">Vision & Mission</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-brave-light-gray p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 font-montserrat text-brave-teal">Vision</h3>
              <p className="text-lg leading-relaxed">
                African girls lead, speak up and create safe spaces
              </p>
            </div>
            
            <div className="bg-brave-light-gray p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 font-montserrat text-brave-teal">Mission</h3>
              <p className="text-lg leading-relaxed">
                To inspire and empower girl leaders
              </p>
            </div>
          </div>
        </div>

        {/* Mandate Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center font-montserrat text-brave-gray">Our Pledge</h2>
          <div className="max-w-4xl mx-auto bg-brave-light-gray p-8 rounded-lg">
            <p className="text-lg leading-relaxed mb-6">
              To empower girls and young women to speak up for themselves and others, to lead and create safe spaces in their communities that will allow them to fight intergenerational cycles of violence and poverty. This shall be achieved through, inter alia:
            </p>
            
            <ul className="space-y-4 pl-6">
              {mandatePoints.map((point, index) => (
                <li key={index} className="flex">
                  <Check className="text-brave-teal flex-shrink-0 mt-1 mr-2" />
                  <span className="text-lg">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Values Section */}
        <div>
          <h2 className="text-3xl font-bold mb-12 text-center font-montserrat text-brave-gray">Values</h2>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <div 
                key={index} 
                className={`relative bg-brave-light-gray p-6 rounded-lg shadow-md text-center transform transition-all duration-1000 ${
                  currentValue === index 
                    ? 'scale-105 shadow-xl border-2 border-brave-orange bg-white' 
                    : 'scale-100 opacity-75 hover:opacity-90'
                } cursor-pointer`}
              >
                {/* Active indicator dot */}
                {currentValue === index && (
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse"></div>
                )}
                
                <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 transition-all duration-500 ${
                  currentValue === index 
                    ? 'bg-brave-orange scale-110' 
                    : 'bg-brave-teal'
                }`}>
                  {value.icon}
                </div>
                <h3 className={`text-xl font-bold mb-3 font-montserrat transition-colors duration-500 ${
                  currentValue === index 
                    ? 'text-brave-orange' 
                    : 'text-brave-gray'
                }`}>
                  {value.title}
                </h3>
                <p className="leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>

          {/* Additional Values */}
          <div className="max-w-4xl mx-auto mt-8 space-y-4">
            <div className="bg-brave-light-gray p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-2 text-brave-teal">Girls' participation:</h4>
              <p>We encourage girls and young women to participate fully</p>
            </div>
            
            <div className="bg-brave-light-gray p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-2 text-brave-teal">Commitment:</h4>
              <p>Diligence in performing duties and devoting sufficient time and energy to the affairs of the organisation</p>
            </div>
            
            <div className="bg-brave-light-gray p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-2 text-brave-teal">Objectivity:</h4>
              <p>Governing without bias, conflict of interest or the undue influence of other parties</p>
            </div>
            
            <div className="bg-brave-light-gray p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-2 text-brave-teal">Compassion:</h4>
              <p>Understanding that the mission of Brave Rock Girl is centred around enriching the lives of girls and young women and never acting in a way that dehumanises, endangers, or marginalises any individual or community that we serve</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ValuesMandateSection;
