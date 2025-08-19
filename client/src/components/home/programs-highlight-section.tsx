import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const ProgramsHighlightSection = () => {
  const pageLinks = [
    { name: "About", path: "/about" },
    { name: "Programmes", path: "/programmes" },
    { name: "Impact", path: "/impact" }
  ];

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-center space-x-12">
          {pageLinks.map((link) => (
            <Link key={link.path} href={link.path}>
              <span className="py-6 px-4 text-brave-teal hover:text-brave-teal-dark font-montserrat font-semibold flex items-center transition duration-300 group cursor-pointer">
                <span className="group-hover:text-brave-gray">{link.name}</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:text-brave-orange transition-colors" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgramsHighlightSection;
