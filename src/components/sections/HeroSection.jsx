// "use client";

// import { Download, Phone, Mail, MapPin, Calendar, Heart } from "lucide-react";
// import { Section } from "../ui/Section";
// import { Button } from "../ui/Button";
// import { Badge } from "../ui/Badge";
// import { useScrollAnimation } from "../../hooks/useScrollAnimation";
// import { useResponsive } from "../../hooks/useResonsive";
// import { personalData } from "../../data/personalData";

// export const HeroSection = () => {
//   const { scrollToSection } = useScrollAnimation();
//   const { isMobile } = useResponsive();

//   const handleDownload = () => {
//     // This would trigger PDF download in a real implementation
//     window.print();
//   };

//   return (
//     <Section
//       id="hero"
//       background="gradient"
//       padding="xl"
//       className="pt-24 md:pt-32"
//     >
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//         {/* Left Content */}
//         <div className="space-y-6">
//           {/* Ganpati Ji Blessing */}
//           <div className="flex items-center space-x-2 text-primary-600">
//             <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
//               <span className="text-lg">🙏</span>
//             </div>
//             <span className="text-sm font-medium">ॐ गं गणपतये नमः</span>
//           </div>

//           {/* Main Content */}
//           <div>
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-700 mb-4">
//               {personalData.name}
//             </h1>
//             <p className="text-xl md:text-2xl text-secondary-600 mb-2">
//               {personalData.title}
//             </p>
//             <p className="text-lg text-gray-600 mb-6">{personalData.tagline}</p>
//           </div>

//           {/* Key Details */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <div className="flex items-center space-x-3">
//               <Calendar className="w-5 h-5 text-primary-600" />
//               <div>
//                 <p className="text-sm text-gray-600">Age</p>
//                 <p className="font-semibold text-primary-700">
//                   {personalData.age} years
//                 </p>
//               </div>
//             </div>
//             <div className="flex items-center space-x-3">
//               <MapPin className="w-5 h-5 text-primary-600" />
//               <div>
//                 <p className="text-sm text-gray-600">Location</p>
//                 <p className="font-semibold text-primary-700">Mumbai, India</p>
//               </div>
//             </div>
//           </div>

//           {/* Badges */}
//           <div className="flex flex-wrap gap-2">
//             <Badge variant="primary">Professional Chef</Badge>
//             <Badge variant="accent">Business Owner</Badge>
//             <Badge variant="secondary">Hotel Management Graduate</Badge>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4">
//             <Button
//               size="lg"
//               onClick={() => scrollToSection("contact")}
//               className="flex items-center justify-center"
//             >
//               <Heart className="w-5 h-5 mr-2" />
//               Express Interest
//             </Button>
//             <Button
//               variant="outline"
//               size="lg"
//               onClick={handleDownload}
//               className="flex items-center justify-center"
//             >
//               <Download className="w-5 h-5 mr-2" />
//               Download Biodata
//             </Button>
//           </div>

//           {/* Quick Contact */}
//           <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-gray-200">
//             <a
//               href={`tel:${personalData.contacts[0].number}`}
//               className="flex items-center text-primary-600 hover:text-primary-700 transition-colors"
//             >
//               <Phone className="w-4 h-4 mr-2" />
//               <span className="text-sm">{personalData.contacts[0].number}</span>
//             </a>
//             <a
//               href={`mailto:${personalData.email}`}
//               className="flex items-center text-primary-600 hover:text-primary-700 transition-colors"
//             >
//               <Mail className="w-4 h-4 mr-2" />
//               <span className="text-sm">{personalData.email}</span>
//             </a>
//           </div>
//         </div>

//         {/* Right Content - Profile Image */}
//         <div className="relative">
//           <div className="relative max-w-md mx-auto">
//             {/* Decorative Background */}
//             <div className="absolute inset-0 bg-gradient-to-br from-primary-200 to-accent-200 rounded-2xl transform rotate-6"></div>
//             <div className="absolute inset-0 bg-gradient-to-br from-accent-200 to-primary-200 rounded-2xl transform -rotate-3"></div>

//             {/* Profile Image Container */}
//             <div className="relative bg-white rounded-2xl p-8 shadow-xl">
//               <div className="aspect-[3/4] bg-gradient-to-br from-primary-100 to-accent-100 rounded-xl flex items-center justify-center">
//                 <div className="text-center">
//                   <div className="w-24 h-24 bg-primary-200 rounded-full mx-auto mb-4 flex items-center justify-center">
//                     <span className="text-3xl">👨‍🍳</span>
//                   </div>
//                   <p className="text-gray-600 text-sm">Professional Photo</p>
//                   <p className="text-gray-500 text-xs">Coming Soon</p>
//                 </div>
//               </div>

//               {/* Floating Details */}
//               <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-4">
//                 <div className="text-center">
//                   <p className="text-2xl font-bold text-primary-700">6+</p>
//                   <p className="text-xs text-gray-600">Years Experience</p>
//                 </div>
//               </div>

//               <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-4">
//                 <div className="text-center">
//                   <p className="text-2xl">🏆</p>
//                   <p className="text-xs text-gray-600">Head Chef</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Section>
//   );
// };

"use client";

import {
  Download,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Heart,
  MessageCircle,
} from "lucide-react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { openWhatsApp } from "../../utils/whatsapp";
import { downloadPDFWithFeedback } from "../../utils/pdfDownload";

export const HeroSection = () => {
  const handleWhatsAppClick = () => {
    // Use the main phone number for WhatsApp
    openWhatsApp("9324643319", "marriageInquiry");
  };

  const handleDownloadBiodata = () => {
    // Download the PDF file
    downloadPDFWithFeedback("Hiren_Pithva.pdf");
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
                className="flex items-center justify-center bg-blue-600 hover:bg-blue-700"
              >
                <Heart className="w-5 h-5 mr-2" />
                Express Interest
              </Button>

              <Button
                onClick={handleDownloadBiodata}
                className="flex items-center justify-center border-2 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Biodata
              </Button>
            </div>

            {/* Contact Methods */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-gray-200">
              <button
                onClick={() => window.open("tel:+919324643319")}
                className="flex items-center text-blue-600 hover:text-blue-700 transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                <span className="text-sm">+91 9324643319</span>
              </button>

              <button
                onClick={() => window.open("mailto:hirenpithwa22@gmail.com")}
                className="flex items-center text-blue-600 hover:text-blue-700 transition-colors"
              >
                <Mail className="w-4 h-4 mr-2" />
                <span className="text-sm">hirenpithwa22@gmail.com</span>
              </button>

              <button
                onClick={handleWhatsAppClick}
                className="flex items-center text-green-600 hover:text-green-700 transition-colors font-medium"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                <span className="text-sm">WhatsApp Message</span>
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
                <div className="aspect-[3/4] bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-blue-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-3xl">👨‍🍳</span>
                    </div>
                    <p className="text-gray-600 text-sm">Professional Photo</p>
                    <p className="text-gray-500 text-xs">Add your photo here</p>
                  </div>
                </div>

                {/* Floating Details */}
                <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-700">6+</p>
                    <p className="text-xs text-gray-600">Years Experience</p>
                  </div>
                </div>

                <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-4">
                  <div className="text-center">
                    <p className="text-2xl">🏆</p>
                    <p className="text-xs text-gray-600">Head Chef</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp Quick Action */}
        <div className="mt-12 text-center">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">
              Quick WhatsApp Contact
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Send a message directly on WhatsApp for immediate response
            </p>
            <Button
              onClick={handleWhatsAppClick}
              className="bg-green-500 hover:bg-green-600 text-white w-full"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Message on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
