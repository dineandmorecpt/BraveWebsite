import { Users, Shield, Award, Check } from "lucide-react";

const ValuesMandateSection = () => {
  const values = [
    {
      icon: <Users className="text-white text-2xl" />,
      title: "Inclusivity",
      description: "We welcome and respect all girls regardless of background, ability, or circumstance."
    },
    {
      icon: <Shield className="text-white text-2xl" />,
      title: "Integrity",
      description: "We operate with honesty, transparency, and ethical principles in all our work."
    },
    {
      icon: <Award className="text-white text-2xl" />,
      title: "Competence",
      description: "We commit to excellence, continuous learning, and evidence-based practices."
    }
  ];

  const mandatePoints = [
    "Creating safe spaces where girls can learn, grow, and express themselves freely",
    "Providing academic support that complements school curriculum",
    "Offering mentorship and role models to inspire future paths",
    "Developing life skills essential for personal and professional success",
    "Engaging with families and the wider community to create sustainable change"
  ];

  return (
    <div className="py-16 bg-brave-light-gray">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Values Column */}
          <div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">Values</h2>
            
            <div className="grid grid-cols-2 gap-6">
              {values.slice(0, 2).map((value, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                  <div className="w-16 h-16 mx-auto bg-brave-teal rounded-full flex items-center justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2 font-montserrat">{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              ))}
              
              <div className="bg-white p-6 rounded-lg shadow-md text-center col-span-2 max-w-xs mx-auto">
                <div className="w-16 h-16 mx-auto bg-brave-teal rounded-full flex items-center justify-center mb-4">
                  {values[2].icon}
                </div>
                <h3 className="text-xl font-bold mb-2 font-montserrat">{values[2].title}</h3>
                <p>{values[2].description}</p>
              </div>
            </div>
          </div>
          
          {/* Mandate Column */}
          <div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">Mandate</h2>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <p className="text-lg leading-relaxed mb-6">
                BRAVE Foundation is committed to addressing the specific educational, social, and economic 
                challenges facing girls in Manenberg. Our mandate extends beyond conventional education to include:
              </p>
              
              <ul className="space-y-4 pl-6 mb-6">
                {mandatePoints.map((point, index) => (
                  <li key={index} className="flex">
                    <Check className="text-brave-teal flex-shrink-0 mt-1 mr-2" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              
              <p className="text-lg leading-relaxed">
                Through this comprehensive approach, we work to dismantle barriers to education and 
                opportunity, empowering girls to define their own futures and contribute to positive 
                transformation in their community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ValuesMandateSection;
