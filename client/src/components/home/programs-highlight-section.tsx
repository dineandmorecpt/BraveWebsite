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
    <div className="py-12 bg-gradient-to-r from-brave-teal via-brave-teal-dark to-brave-teal relative overflow-hidden">
      {/* Decorative floating elements */}
      <div className="absolute top-4 left-10 w-16 h-16 bg-white/10 rounded-full blur-sm animate-pulse"></div>
      <div className="absolute bottom-6 right-20 w-12 h-12 bg-brave-orange/20 rounded-full blur-sm animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-white/5 rounded-full blur-lg animate-pulse delay-500"></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="flex flex-wrap justify-center gap-4">
          {pageLinks.map((link, index) => (
            <Link key={link.path} href={link.path}>
              <span className="py-6 px-6 text-white hover:text-brave-teal-light font-montserrat font-semibold flex items-center transition-all duration-300 group cursor-pointer hover:bg-white/10 rounded-lg hover:shadow-lg hover:scale-105 transform">
                <span className="group-hover:text-white transition-colors">{link.name}</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:text-brave-orange transition-all group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgramsHighlightSection;