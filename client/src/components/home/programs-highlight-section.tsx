import { Link } from "wouter";
import { Book, Users, Heart, ArrowRight } from "lucide-react";

const ProgramsHighlightSection = () => {
  const programs = [
    {
      icon: <Book className="text-white text-3xl" />,
      title: "Academic Support",
      description: "Our tutoring and homework assistance programs help girls excel academically, providing resources and guidance to build strong educational foundations."
    },
    {
      icon: <Users className="text-white text-3xl" />,
      title: "Mentorship",
      description: "We connect girls with successful role models who provide guidance, inspiration, and practical advice for navigating challenges and setting goals."
    },
    {
      icon: <Heart className="text-white text-3xl" />,
      title: "Life Skills",
      description: "Beyond academics, we develop crucial skills like financial literacy, communication, leadership, and resilience to prepare girls for future success."
    }
  ];

  const pageLinks = [
    { name: "About", path: "/about" },
    { name: "Programmes", path: "/programmes" },
    { name: "Impact", path: "/impact" }
  ];

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div key={index} className="bg-brave-light-gray rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-20 h-20 mx-auto bg-brave-teal rounded-full flex items-center justify-center mb-6">
                {program.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 font-montserrat text-brave-gray">{program.title}</h3>
              <p className="text-brave-gray">
                {program.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 flex justify-center space-x-12">
          {pageLinks.map((link) => (
            <Link key={link.path} href={link.path}>
              <a className="py-6 px-4 text-brave-teal hover:text-brave-teal-dark font-montserrat font-semibold flex items-center transition duration-300">
                <span>{link.name}</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgramsHighlightSection;
