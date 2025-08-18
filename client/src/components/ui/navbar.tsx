import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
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
    <header className={`sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? 'shadow-md' : ''}`} 
            style={{ backgroundColor: 'hsl(174, 50%, 70%)' }}>
      {/* Top bar with social icons and contact */}
      <div className="py-2" style={{ backgroundColor: 'hsl(174, 55%, 65%)' }}>
        <div className="container mx-auto px-4 flex justify-end items-center space-x-4">
          <div className="flex items-center space-x-4 text-sm">
            <span className="text-white">CONTACT US</span>
            <span className="text-white">JOIN US</span>
            <div className="flex space-x-2">
              <span className="text-white">📧</span>
              <span className="text-white">🐦</span>
              <span className="text-white">📘</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main navigation */}
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/">
            <a className="flex items-center">
              <img 
                src={braveLogo} 
                alt="BRAVE Foundation Logo" 
                className="h-16 md:h-20 w-auto"
              />
            </a>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center">
          <nav className="flex space-x-8">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path}>
                <a className={`relative text-white hover:text-gray-200 transition-colors duration-300 font-montserrat font-medium text-sm tracking-wide ${isActive(link.path) ? 'active text-white font-semibold border-b-2 border-white' : ''}`}>
                  {link.name}
                </a>
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center">
          <button 
            onClick={toggleMenu}
            className="p-2 rounded-md text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-white/20 transition-all duration-300" style={{ backgroundColor: 'hsl(174, 50%, 70%)' }}>
          <nav className="px-4 py-2 space-y-2">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path}>
                <a 
                  className={`block py-2 px-4 font-montserrat text-white hover:bg-white/10 rounded ${
                    isActive(link.path) ? 'text-white font-semibold bg-white/10' : ''
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
