import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import SearchComponent from "@/components/ui/search";
import braveLogo from "@assets/brave-logo-teal.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Programmes", path: "/programmes" },
    { name: "Impact", path: "/impact" },
    { name: "Donate", path: "/donate" },
    { name: "Events", path: "/events" },
    { name: "Blog", path: "/blog" },
    { name: "Team", path: "/team" },
  ];

  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className={`sticky top-0 bg-gray-200 z-50 transition-shadow duration-300 ${scrolled ? 'shadow-md' : ''}`}>
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/">
            <a className="flex items-center">
              <img 
                src={braveLogo} 
                alt="BRAVE Foundation Logo" 
                className="h-12 md:h-16 w-auto"
              />
            </a>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <nav className="flex space-x-6">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path}>
                <a className={`relative text-gray-800 hover:text-black transition-colors duration-300 font-montserrat font-medium ${isActive(link.path) ? 'active text-black' : ''}`}>
                  {link.name}
                </a>
              </Link>
            ))}
          </nav>
          
          <SearchComponent />
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={toggleMenu}
            className="p-2 rounded-md text-gray-800 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-100 border-t border-gray-300 transition-all duration-300">
          <nav className="px-4 py-2 space-y-2">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path}>
                <a 
                  className={`block py-2 px-4 font-montserrat text-gray-800 hover:bg-gray-200 rounded ${
                    isActive(link.path) ? 'text-black font-semibold' : ''
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </Link>
            ))}
          </nav>
          <div className="px-4 py-2 pb-4">
            <SearchComponent isMobile />
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
