import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import braveLogo from "@assets/brave-logo-teal.png";
import { usePageTransition } from "@/hooks/use-page-transition";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { navigateWithTransition } = usePageTransition();
  const [scrolled, setScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollBottom = currentScrollY + windowHeight;
      
      if (currentScrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check if user is at or near the bottom of the page
      const isAtBottom = scrollBottom >= documentHeight - 50;

      // Hide header when scrolling down, show when scrolling up or at top
      // But keep it hidden if user is at the bottom
      if (currentScrollY < 50) {
        setHeaderVisible(true);
      } else if (isAtBottom) {
        setHeaderVisible(false);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHeaderVisible(false);
      } else if (currentScrollY < lastScrollY && !isAtBottom) {
        setHeaderVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  // Function to show header (for footer home link)
  const showHeader = () => {
    setHeaderVisible(true);
  };

  // Expose showHeader function globally for footer to use
  useEffect(() => {
    (window as any).showNavbar = showHeader;
    return () => {
      delete (window as any).showNavbar;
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

  const handleNavClick = (path: string, e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(false); // Close mobile menu
    navigateWithTransition(path);
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 bg-brave-teal ${scrolled ? 'shadow-md' : ''} ${headerVisible ? 'translate-y-0' : '-translate-y-full'}`}>

      
      {/* Main navigation */}
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <img 
            src={braveLogo} 
            alt="BRAVE Foundation Logo" 
            className="h-16 md:h-20 w-auto cursor-pointer"
            onClick={(e) => handleNavClick("/", e)}
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center">
          <nav className="flex space-x-8">
            {navLinks.map((link) => (
              <span 
                key={link.path}
                className={`relative text-white hover:text-gray-200 transition-all duration-300 font-montserrat font-medium text-sm tracking-wide cursor-pointer ${isActive(link.path) ? 'active text-white font-semibold border-b-2 border-white' : ''} hover:border-b-2 hover:border-white`}
                onClick={(e) => handleNavClick(link.path, e)}
              >
                {link.name}
              </span>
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
        <div className="lg:hidden border-t border-white/20 transition-all duration-300" style={{ backgroundColor: 'hsl(174, 55%, 65%)' }}>
          <nav className="px-4 py-2 space-y-2">
            {navLinks.map((link) => (
              <div 
                key={link.path}
                className={`block py-2 px-4 font-montserrat text-white hover:bg-white/10 rounded cursor-pointer ${
                  isActive(link.path) ? 'text-white font-semibold bg-white/10' : ''
                }`}
                onClick={(e) => handleNavClick(link.path, e)}
              >
                {link.name}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
