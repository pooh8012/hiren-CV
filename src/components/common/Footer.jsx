"use client";

import { Heart, ArrowUp, Phone, Mail, MapPin } from "lucide-react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { personalData } from "../../data/personalData";

export const Footer = () => {
  const { scrollToTop } = useScrollAnimation();

  return (
    <footer className="bg-primary-700 text-white">
      <Container>
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About */}
            <div className="col-span-1 md:col-span-2 lg:col-span-1">
              <h3 className="text-xl font-bold mb-4">Hiren Pithva</h3>
              <p className="text-primary-100 mb-4">
                Professional Chef & Business Owner from Mumbai. Passionate about
                culinary excellence and family values.
              </p>
              <div className="flex items-center text-primary-200">
                <Heart className="w-4 h-4 mr-2 text-red-400" />
                <span className="text-sm">
                  Open to suitable marriage proposals
                </span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#about"
                    className="text-primary-100 hover:text-white transition-colors"
                  >
                    About Me
                  </a>
                </li>
                <li>
                  <a
                    href="#family"
                    className="text-primary-100 hover:text-white transition-colors"
                  >
                    Family
                  </a>
                </li>
                <li>
                  <a
                    href="#experience"
                    className="text-primary-100 hover:text-white transition-colors"
                  >
                    Experience
                  </a>
                </li>
                <li>
                  <a
                    href="#preferences"
                    className="text-primary-100 hover:text-white transition-colors"
                  >
                    Partner Preferences
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">
                Contact Information
              </h4>
              <div className="space-y-3">
                <div className="flex items-center text-primary-100">
                  <Phone className="w-4 h-4 mr-3" />
                  <div>
                    <p className="text-sm">+91 9324643319</p>
                    <p className="text-sm">+91 9987250990</p>
                  </div>
                </div>
                <div className="flex items-center text-primary-100">
                  <Mail className="w-4 h-4 mr-3" />
                  <p className="text-sm">{personalData.email}</p>
                </div>
                <div className="flex items-center text-primary-100">
                  <MapPin className="w-4 h-4 mr-3" />
                  <p className="text-sm">{personalData.currentLocation}</p>
                </div>
              </div>
            </div>

            {/* Professional Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Professional</h4>
              <div className="space-y-2 text-primary-100">
                <p className="text-sm">Current: Chef at Food Adda</p>
                <p className="text-sm">Business: JAI KHODIYAR FABRICATORS</p>
                <p className="text-sm">Education: Hotel & Tourism Management</p>
                <p className="text-sm">Experience: 6+ Years</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-600 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-primary-200 text-sm mb-4 md:mb-0">
              <p>
                &copy; 2024 Hiren Pithva. Created with care for finding the
                right life partner.
              </p>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="text-primary-100 hover:text-white hover:bg-primary-600"
            >
              <ArrowUp className="w-4 h-4 mr-2" />
              Back to Top
            </Button>
          </div>
        </div>
      </Container>
    </footer>
  );
};
