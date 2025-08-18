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
    <footer className="text-white py-12" style={{ backgroundColor: 'hsl(174, 55%, 65%)' }}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div>
            <Link href="/">
              <a>
                <img src={braveLogo} alt="BRAVE Foundation Logo" className="h-16 w-auto mb-4" />
              </a>
            </Link>
            <p className="text-sm">
              BRAVE Foundation is committed to empowering girls through education, mentorship, and community engagement.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-4 font-montserrat">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path}>
                    <a className="hover:text-gray-200 transition-all duration-300 border-b-2 border-transparent hover:border-white pb-1">{link.name}</a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-4 font-montserrat">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-center">
                <MapPin className="w-6 h-6" />
                <span className="ml-2">123 Education Street, Manenberg, Cape Town</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-6 h-6" />
                <span className="ml-2">info@bravesa.org.za</span>
              </li>
            </ul>
          </div>

          {/* Connect with us */}
          <div>
            <h4 className="text-xl font-bold mb-4 font-montserrat">Connect With Us</h4>
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target={social.url !== "#" ? "_blank" : undefined}
                  rel={social.url !== "#" ? "noopener noreferrer" : undefined}
                  className="bg-white text-brave-teal hover:bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center transition duration-300"
                  aria-label={social.ariaLabel}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <div>
              <h5 className="font-semibold mb-2">Subscribe to our newsletter</h5>
              <div className="flex">
                <Input 
                  type="email" 
                  placeholder="Your email" 
                  className="rounded-r-none focus:ring-white text-gray-900 bg-white border-white"
                />
                <Button 
                  className="bg-white text-brave-teal hover:bg-gray-100 rounded-l-none px-4"
                  aria-label="Subscribe"
                >
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/30 mt-12 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} BRAVE Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
