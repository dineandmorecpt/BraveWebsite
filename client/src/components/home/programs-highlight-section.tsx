import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import AfricanScrollAnimation from "@/components/ui/african-scroll-animation";
import UbuntuCircleAnimation from "@/components/ui/ubuntu-circle-animation";

const ProgramsHighlightSection = () => {
  const pageLinks = [
    { name: "About", path: "/about" },
    { name: "Programmes", path: "/programmes" },
    { name: "Impact", path: "/impact" }
  ];

  return (
    <div className="py-16 bg-white relative overflow-hidden">
      {/* Ubuntu circle decorations */}
      <div className="absolute top-8 left-1/4">
        <UbuntuCircleAnimation size="small" className="opacity-10" />
      </div>
      <div className="absolute bottom-8 right-1/4">
        <UbuntuCircleAnimation size="small" className="opacity-15" />
      </div>
      
      <div className="container mx-auto px-4 relative">
        <AfricanScrollAnimation animation="fadeInUp" delay={200}>
          <div className="flex justify-center space-x-12">
            {pageLinks.map((link, index) => (
              <AfricanScrollAnimation key={link.path} animation="scaleIn" delay={300 + index * 100}>
                <Link href={link.path}>
                  <span className="py-6 px-4 text-sa-green hover:text-sa-gold font-montserrat font-semibold flex items-center transition duration-300 group african-float cursor-pointer">
                    <span className="group-hover:text-sa-blue mzansi-wave">{link.name}</span>
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:text-sa-red transition-colors group-hover:translate-x-1" />
                  </span>
                </Link>
              </AfricanScrollAnimation>
            ))}
          </div>
        </AfricanScrollAnimation>
      </div>
    </div>
  );
};

export default ProgramsHighlightSection;
