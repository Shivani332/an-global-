"use client"
import Image from "next/image";
import { Phone, Mail, MapPin, Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    // { href: "/testing", label: "Testing Process" },
    { href: "/contact-us", label: "Contact" },
  ];

  return (
    <header className=" w-full h-20  mb-2 top-0 left-0 right-0 z-50  shadow-lg">
    
      {/* Main nav */}
      <nav className="backdrop-blur-md bg-white text-black ">
        <div className=" container mx-auto  py- flex items-center justify-between  ">
          {/* Logo */}
          <a href="/" className="flex items-center gap-0">
            <div className="w-20 h-20 mb-5  ">
              {/* <span className="text-white font-display font-bold text-xl">M</span> */}
              <Image  src="/weblogo.png" alt="company logo" width={120} height={120} />
            </div>
            <div >
              <h1 className="font-display p-0 font-bold text-xl">MQTL Laboratory</h1>
              <p className="text-xs text-black">Quality & Testing</p>
            </div>
          </a>

          {/* Desktop nav with hover effects */}
          <div className="text-lg hidden lg:flex items-center gap-10 ml-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative font-medium text-black hover:text-gray-600 transition-colors duration-300 group"
              >
                {link.label}
                {/* Animated underline */}
                <span className=" absolute left-0 -bottom-1 w-0 h-0.5 bg-linear-to-r from-red-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-800 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile nav */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md border-t border-gray-700 py-6 px-6 animate-slideDown">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative text-gray-300 hover:text-white font-medium py-2 transition-colors group"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-linear-to-r from-red-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;


