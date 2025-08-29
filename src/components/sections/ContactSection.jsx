"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Heart,
  Download,
  Globe,
  Clock,
} from "lucide-react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";

// Updated PDF download function with better error handling
const downloadPDFWithFeedback = (filename) => {
  try {
    // Method 1: Direct download using anchor element
    const link = document.createElement("a");
    link.href = `/pdfs/${filename}`;
    link.download = filename;
    link.style.display = "none";

    // Add to DOM, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Show success feedback
    console.log(`PDF ${filename} download initiated`);

    // Optional: Show a toast or alert after a short delay
    setTimeout(() => {
      alert("PDF download started! Check your downloads folder.");
    }, 500);
  } catch (error) {
    console.error("PDF download failed:", error);

    // Fallback: Open in new tab
    try {
      const newWindow = window.open(`/pdfs/${filename}`, "_blank");
      if (!newWindow) {
        alert(
          "Please allow popups to download the PDF, or contact Hiren directly."
        );
      } else {
        console.log("PDF opened in new tab as fallback");
      }
    } catch (fallbackError) {
      console.error("Fallback method also failed:", fallbackError);
      alert(
        "PDF download failed. Please contact Hiren directly for the biodata."
      );
    }
  }
};

export const ContactSection = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleWhatsAppClick = () => {
    const message = `🙏 Namaste,

I am interested in Hiren Pithva's marriage proposal. Could you please share more details about the family and arrange a suitable meeting time?

Looking forward to hearing from you.

Best regards`;

    const whatsappUrl = `https://wa.me/919324643319?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleDownloadBiodata = async () => {
    if (isDownloading) return; // Prevent multiple downloads

    setIsDownloading(true);

    try {
      // Try multiple filenames in case the file has a different name
      const possibleFilenames = [
        "Hiren-Bio.pdf",
        "Hiren_Pithva_Biodata.pdf",
        "Hiren_Biodata.pdf",
        "biodata.pdf",
      ];

      // Try the first filename (current one)
      downloadPDFWithFeedback(possibleFilenames[0]);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Download failed. Please contact Hiren directly for the biodata.");
    } finally {
      // Reset downloading state after a delay
      setTimeout(() => setIsDownloading(false), 2000);
    }
  };

  const contacts = [
    {
      type: "Primary",
      number: "+91 9324643319",
      description: "Main contact number",
    },
    {
      type: "Secondary",
      number: "+91 9892215388",
      description: "Alternative contact",
    },
    {
      type: "Alternate",
      number: "+91 9987250990",
      description: "Family contact",
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-4">
            <Globe className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-blue-700 font-semibold text-sm">
              Get In Touch
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent mb-6">
            Let's Connect
          </h2>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
            Ready to start a conversation? Whether it's about marriage proposals
            or professional opportunities, I'm here to connect with you.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Cards */}
          <div className="lg:col-span-2 space-y-6">
            {/* Phone Numbers Card */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl text-white">
                  <Phone className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 ml-4">
                  Phone Numbers
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {contacts.map((contact, index) => (
                  <div
                    key={index}
                    className="group p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    <div className="text-center">
                      <Badge
                        className={`mb-3 ${
                          contact.type === "Primary"
                            ? "bg-blue-100 text-blue-700"
                            : contact.type === "Secondary"
                            ? "bg-green-100 text-green-700"
                            : "bg-purple-100 text-purple-700"
                        }`}
                      >
                        {contact.type}
                      </Badge>
                      <p className="font-bold text-gray-800 text-lg mb-1">
                        {contact.number}
                      </p>
                      <p className="text-sm text-gray-500 mb-4">
                        {contact.description}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(`tel:${contact.number}`)}
                        className="w-full border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300 group-hover:shadow-md transition-all"
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Call Now
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Email & Location Card */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-white">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 ml-4">
                  Email & Location
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="group p-4 bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-100 hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <div className="text-center">
                    <Mail className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                    <p className="font-semibold text-gray-800 mb-2">
                      Email Address
                    </p>
                    <p className="text-sm text-gray-600 mb-4 break-all">
                      hirenpithwa22@gmail.com
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        window.open("mailto:hirenpithwa22@gmail.com")
                      }
                      className="w-full border-blue-200 text-blue-600 hover:bg-blue-50"
                    >
                      Send Email
                    </Button>
                  </div>
                </div>

                <div className="group p-4 bg-gradient-to-br from-green-50 to-white rounded-xl border border-green-100 hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-green-500 mx-auto mb-3" />
                    <Badge className="bg-green-100 text-green-700 mb-2">
                      Current
                    </Badge>
                    <p className="font-semibold text-gray-800 mb-2">Mumbai</p>
                    <p className="text-sm text-gray-600">Maharashtra, India</p>
                  </div>
                </div>

                <div className="group p-4 bg-gradient-to-br from-amber-50 to-white rounded-xl border border-amber-100 hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-amber-500 mx-auto mb-3" />
                    <Badge className="bg-amber-100 text-amber-700 mb-2">
                      Native
                    </Badge>
                    <p className="font-semibold text-gray-800 mb-2">
                      Bhesan, Junagadh
                    </p>
                    <p className="text-sm text-gray-600">Gujarat, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions Sidebar */}
          <div className="space-y-6">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                Quick Actions
              </h3>

              <div className="space-y-4">
                <Button
                  className="w-full justify-center bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 py-3"
                  onClick={() => window.open(`tel:+919324643319`)}
                >
                  <Phone className="w-5 h-5 mr-3" />
                  Call Now
                </Button>

                <Button
                  className="w-full justify-center bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 py-3"
                  onClick={handleWhatsAppClick}
                >
                  <MessageCircle className="w-5 h-5 mr-3" />
                  WhatsApp
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-center border-2 border-purple-300 text-purple-600 hover:bg-gradient-to-r hover:from-purple-500 hover:to-purple-600 hover:text-white hover:border-purple-500 transition-all duration-300 py-3"
                  onClick={() => window.open(`mailto:hirenpithwa22@gmail.com`)}
                >
                  <Mail className="w-5 h-5 mr-3" />
                  Send Email
                </Button>
              </div>
            </div>

            {/* Response Time Card */}
            <div className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl p-6 border border-rose-200">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-rose-500 rounded-full mb-4">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-rose-800 mb-2">
                  Quick Response
                </h4>
                <p className="text-sm text-rose-700 flex items-center justify-center">
                  <Heart className="w-4 h-4 mr-2 text-rose-500" />
                  All inquiries answered within 24 hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
