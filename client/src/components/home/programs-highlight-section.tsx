import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const ProgramsHighlightSection = () => {
  const pageLinks = [
    { name: "About", path: "/about" },
    { name: "Programs", path: "/programs" },
    { name: "Impact", path: "/impact" },
    { name: "Events", path: "/events" },
    { name: "Donate", path: "/donate" },
  ];

  return (
    <div className="py-12 bg-brave-teal">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-4">
          {pageLinks.map((link) => (
            <Link key={link.path} href={link.path}>
              <span className="py-6 px-4 text-white hover:text-brave-teal-light font-montserrat font-semibold flex items-center transition duration-300 group cursor-pointer">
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