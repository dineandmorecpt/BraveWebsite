import { Link } from "wouter";
import { Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import braveLogo from "@assets/brave-logo-teal.png";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Programmes", path: "/programmes" },
    { name: "Impact", path: "/impact" },
    { name: "Donate", path: "/donate" },
  ];

  const socialLinks = [
    { icon: <FaFacebookF className="w-4 h-4" />, url: "https://www.facebook.com/BRAVE.RockGirl/", ariaLabel: "Facebook" },
    { icon: <FaTwitter className="w-4 h-4" />, url: "https://x.com/BRAVE_RockGirl", ariaLabel: "Twitter" },
    { icon: <FaInstagram className="w-4 h-4" />, url: "https://www.instagram.com/brave_rockgirl/", ariaLabel: "Instagram" },
    { icon: <FaLinkedinIn className="w-4 h-4" />, url: "https://www.linkedin.com/company/braverockgirl/?originalSubdomain=za", ariaLabel: "LinkedIn" },
  ];

  return (
    <footer className="text-white py-8" style={{ backgroundColor: 'hsl(174, 81%, 39%)' }}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-6">
          {/* Logo and description */}
          <div>
            <Link href="/">
              <img src={braveLogo} alt="BRAVE Foundation Logo" className="h-16 w-auto mb-4 cursor-pointer" style={{ filter: 'brightness(0) invert(1)' }} />
            </Link>
            <p className="text-sm">
              BRAVE Foundation is committed to empowering girls through education, mentorship, and community engagement.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-3 font-montserrat">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path}>
                    <span 
                      className="hover:text-gray-200 transition-all duration-300 border-b-2 border-transparent hover:border-white pb-1 cursor-pointer"
                      onClick={link.path === "/" ? () => {
                        if ((window as any).showNavbar) {
                          (window as any).showNavbar();
                        }
                      } : undefined}
                    >
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-3 font-montserrat">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-center">
                <MapPin className="w-6 h-6" />
                <span className="ml-2">18B, Waverly Business Park Wyecroft Road, Observatory</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-6 h-6" />
                <span className="ml-2">info@bravesa.org.za</span>
              </li>
            </ul>
          </div>

          {/* Connect with us */}
          <div>
            <h4 className="text-lg font-bold mb-3 font-montserrat">Connect With Us</h4>
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target={social.url !== "#" ? "_blank" : undefined}
                  rel={social.url !== "#" ? "noopener noreferrer" : undefined}
                  className="bg-white text-brave-teal hover:bg-brave-teal hover:text-white hover:scale-110 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:shadow-lg"
                  aria-label={social.ariaLabel}
                >
                  {social.icon}
                </a>
              ))}
            </div>

          </div>
        </div>

        <div className="border-t border-white/30 mt-8 pt-4 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Brave Rock Girl. NPO 168-667. All rights reserved.</p>
          <p>Site by Incentivise Pty Ltd.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
