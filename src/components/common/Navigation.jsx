"use client";

import { useState } from "react";
import { Menu, X, User, Phone, Mail } from "lucide-react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { useResponsive } from "../../hooks/useResonsive";

const navItems = [
  { name: "Home", href: "hero" },
  { name: "About", href: "about" },

  { name: "Experience", href: "experience" },
  { name: "Family", href: "family" },
  // { name: "Partner Preferences", href: "preferences" },
  { name: "Contact", href: "contact" },
];

export const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isScrolled, scrollToSection } = useScrollAnimation();
  const { isMobile } = useResponsive();

  const handleNavClick = (href) => {
    scrollToSection(href);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-700 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-primary-700 text-lg">
                Hiren Pithva
              </h1>
              <p className="text-xs text-gray-600">Chef & Business Owner</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          {!isMobile && (
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className="text-gray-700 hover:text-primary-700 font-medium transition-colors duration-200"
                >
                  {item.name}
                </button>
              ))}
            </div>
          )}

          {/* Contact Buttons (Desktop) */}
          {!isMobile && (
            <div className="hidden md:flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleNavClick("contact")}
              >
                <Phone className="w-4 h-4 mr-2" />
                Contact
              </Button>
              <Button
                size="sm"
                onClick={() => window.open("mailto:hirenpithwa22@gmail.com")}
              >
                <Mail className="w-4 h-4 mr-2" />
                Email
              </Button>
            </div>
          )}

          {/* Mobile Menu Button */}
          {isMobile && (
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          )}
        </div>

        {/* Mobile Menu */}
        {isMobile && isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4">
            <div className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-primary-700 font-medium transition-colors duration-200"
                >
                  {item.name}
                </button>
              ))}
              <div className="flex flex-col space-y-2 px-4 pt-4 border-t border-gray-200">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleNavClick("contact")}
                  className="w-full justify-center"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Contact
                </Button>
                <Button
                  size="sm"
                  onClick={() => window.open("mailto:hirenpithwa22@gmail.com")}
                  className="w-full justify-center"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </Button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
};
