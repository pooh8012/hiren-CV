"use client";

import { Download, Phone, Mail, MapPin, Calendar, Heart } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { downloadPDFWithFeedback } from "../../utils/pdfDownload";
import { personalData } from "../../data/personalData";

export const HeroSection = () => {
  const handleDownloadBiodata = () => {
    // Try to download the PDF
    downloadPDFWithFeedback("Hiren_Pithva_Biodata.pdf");
  };

  const handleExpressInterest = () => {
    // Scroll to contact section
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 pt-20">
      <div className="max-w-6xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            {/* Ganpati Ji Blessing */}
            <div className="flex items-center space-x-2 text-blue-600">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-lg">🙏</span>
              </div>
              <span className="text-sm font-medium">ॐ गं गणपतये नमः</span>
            </div>

            {/* Main Content */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-4">
                Hiren Pithva
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-2">
                Professional Chef & Business Owner
              </p>
              <p className="text-lg text-gray-500 mb-6">
                Marriage Biodata & Personal Portfolio
              </p>
            </div>

            {/* Key Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-600">Age</p>
                  <p className="font-semibold text-gray-800">25 years</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="font-semibold text-gray-800">Mumbai, India</p>
                </div>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-blue-100 text-blue-800">
                Professional Chef
              </Badge>
              <Badge className="bg-green-100 text-green-800">
                Business Owner
              </Badge>
              <Badge className="bg-purple-100 text-purple-800">
                Hotel Management Graduate
              </Badge>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleExpressInterest}
                className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                <Heart className="w-5 h-5 mr-2" />
                Express Interest
              </Button>

              <Button
                onClick={handleDownloadBiodata}
                className="flex items-center justify-center bg-blue-600 hover:bg-white hover:text-black transition-colors"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Biodata
              </Button>
            </div>

            {/* Contact Information */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-gray-200">
              <button
                onClick={() => window.open("tel:+919324643319")}
                className="flex items-center text-blue-600 hover:text-blue-700 transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                <span className="text-sm">+91 99872 50990</span>
              </button>

              <button
                onClick={() => window.open("mailto:hirenpithwa22@gmail.com")}
                className="flex items-center text-blue-600 hover:text-blue-700 transition-colors"
              >
                <Mail className="w-4 h-4 mr-2" />
                <span className="text-sm">hirenpithwa22@gmail.com</span>
              </button>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="relative">
            <div className="relative max-w-md mx-auto">
              {/* Decorative Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-2xl transform rotate-6"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-200 to-blue-200 rounded-2xl transform -rotate-3"></div>

              {/* Profile Image Container */}
              <div className="relative bg-white rounded-2xl p-8 shadow-xl">
                <div className="aspect-[3/4] bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl overflow-hidden relative">
                  {/* Image with fallback */}
                  <Image
                    src="/images/hiren-profile.jpg"
                    alt="Hiren Pithva - Professional Chef"
                    fill
                    className="object-cover rounded-xl"
                    priority
                    onError={(e) => {
                      // Fallback to placeholder if image fails to load
                      e.target.style.display = "none";
                      e.target.nextElementSibling.style.display = "flex";
                    }}
                  />

                  {/* Fallback placeholder (hidden by default) */}
                  <div
                    className="w-full h-full flex items-center justify-center absolute inset-0"
                    style={{ display: "none" }}
                  >
                    <div className="text-center">
                      <div className="w-24 h-24 bg-blue-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <span className="text-3xl">👨‍🍳</span>
                      </div>
                      <p className="text-gray-600 text-sm">
                        Professional Photo
                      </p>
                      <p className="text-gray-500 text-xs">Hiren Pithva</p>
                    </div>
                  </div>
                </div>

                {/* Floating Details */}
                <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-4 z-10">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-700">6+</p>
                    <p className="text-xs text-gray-600">Years Experience</p>
                  </div>
                </div>

                <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-4 z-10">
                  <div className="text-center">
                    <p className="text-2xl">🏆</p>
                    <p className="text-xs text-gray-600">Head Chef</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
