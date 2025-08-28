// "use client";

// import { useState } from "react";
// import {
//   Phone,
//   Mail,
//   MapPin,
//   Clock,
//   Send,
//   MessageCircle,
//   Heart,
//   Download,
// } from "lucide-react";
// import { Section, SectionHeader } from "../ui/Section";
// import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
// import { Button } from "../ui/Button";
// import { Badge } from "../ui/Badge";
// import { personalData } from "../../data/personalData";

// export const ContactSection = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//     purpose: "marriage",
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // In a real implementation, this would send the data to a backend
//     const subject = `Marriage Proposal Interest - ${formData.name}`;
//     const body = `
// Name: ${formData.name}
// Email: ${formData.email}
// Phone: ${formData.phone}
// Purpose: ${formData.purpose}

// Message:
// ${formData.message}
//     `;
//     window.open(
//       `mailto:${personalData.email}?subject=${encodeURIComponent(
//         subject
//       )}&body=${encodeURIComponent(body)}`
//     );
//   };

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleDownloadBiodata = () => {
//     // This would trigger PDF download in a real implementation
//     window.print();
//   };

//   return (
//     <Section id="contact" background="white" padding="lg">
//       <SectionHeader
//         subtitle="Get In Touch"
//         title="Contact Information"
//         description="Feel free to reach out for marriage proposals or professional opportunities"
//       />

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//         {/* Contact Information */}
//         <div className="space-y-6">
//           {/* Phone Numbers */}
//           <Card padding="lg" hover>
//             <CardHeader>
//               <CardTitle className="flex items-center">
//                 <Phone className="w-5 h-5 mr-2 text-primary-600" />
//                 Phone Numbers
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 {personalData.contacts.map((contact, index) => (
//                   <div
//                     key={index}
//                     className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
//                   >
//                     <div>
//                       <p className="font-medium text-gray-800">
//                         {contact.number}
//                       </p>
//                       <Badge variant="secondary" size="sm">
//                         {contact.type}
//                       </Badge>
//                     </div>
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       onClick={() => window.open(`tel:${contact.number}`)}
//                     >
//                       Call
//                     </Button>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>

//           {/* Email & Location */}
//           <Card padding="lg" hover>
//             <CardHeader>
//               <CardTitle className="flex items-center">
//                 <Mail className="w-5 h-5 mr-2 text-primary-600" />
//                 Email & Location
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                   <div className="flex items-center space-x-3">
//                     <Mail className="w-4 h-4 text-primary-600" />
//                     <span className="text-gray-800">{personalData.email}</span>
//                   </div>
//                   <Button
//                     variant="outline"
//                     size="sm"
//                     onClick={() => window.open(`mailto:${personalData.email}`)}
//                   >
//                     Email
//                   </Button>
//                 </div>

//                 <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                   <div className="flex items-center space-x-3">
//                     <MapPin className="w-4 h-4 text-primary-600" />
//                     <span className="text-gray-800">
//                       {personalData.currentLocation}
//                     </span>
//                   </div>
//                   <Badge variant="primary">Current</Badge>
//                 </div>

//                 <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                   <div className="flex items-center space-x-3">
//                     <MapPin className="w-4 h-4 text-accent-600" />
//                     <span className="text-gray-800">
//                       {personalData.nativePlace}
//                     </span>
//                   </div>
//                   <Badge variant="accent">Native</Badge>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Availability */}
//           <Card padding="lg" hover>
//             <CardHeader>
//               <CardTitle className="flex items-center">
//                 <Clock className="w-5 h-5 mr-2 text-primary-600" />
//                 Best Time to Contact
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-3">
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-700">Weekdays</span>
//                   <Badge variant="primary">6:00 PM - 10:00 PM</Badge>
//                 </div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-700">Weekends</span>
//                   <Badge variant="secondary">10:00 AM - 8:00 PM</Badge>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Quick Actions */}
//           <Card padding="lg" hover>
//             <CardHeader>
//               <CardTitle>Quick Actions</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-3">
//                 <Button
//                   className="w-full justify-center"
//                   onClick={() =>
//                     window.open(`tel:${personalData.contacts[0].number}`)
//                   }
//                 >
//                   <Phone className="w-4 h-4 mr-2" />
//                   Call Now
//                 </Button>
//                 <Button
//                   variant="outline"
//                   className="w-full justify-center"
//                   onClick={() => window.open(`mailto:${personalData.email}`)}
//                 >
//                   <Mail className="w-4 h-4 mr-2" />
//                   Send Email
//                 </Button>
//                 <Button
//                   variant="accent"
//                   className="w-full justify-center"
//                   onClick={handleDownloadBiodata}
//                 >
//                   <Download className="w-4 h-4 mr-2" />
//                   Download Biodata
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Contact Form */}
//         <div>
//           <Card padding="lg" hover>
//             <CardHeader>
//               <CardTitle className="flex items-center">
//                 <MessageCircle className="w-5 h-5 mr-2 text-primary-600" />
//                 Send a Message
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <form onSubmit={handleSubmit} className="space-y-4">
//                 <div>
//                   <label
//                     htmlFor="name"
//                     className="block text-sm font-medium text-gray-700 mb-1"
//                   >
//                     Full Name *
//                   </label>
//                   <input
//                     type="text"
//                     id="name"
//                     name="name"
//                     required
//                     value={formData.name}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
//                     placeholder="Your full name"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="email"
//                     className="block text-sm font-medium text-gray-700 mb-1"
//                   >
//                     Email Address *
//                   </label>
//                   <input
//                     type="email"
//                     id="email"
//                     name="email"
//                     required
//                     value={formData.email}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
//                     placeholder="your.email@example.com"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="phone"
//                     className="block text-sm font-medium text-gray-700 mb-1"
//                   >
//                     Phone Number *
//                   </label>
//                   <input
//                     type="tel"
//                     id="phone"
//                     name="phone"
//                     required
//                     value={formData.phone}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
//                     placeholder="+91 XXXXX XXXXX"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="purpose"
//                     className="block text-sm font-medium text-gray-700 mb-1"
//                   >
//                     Purpose of Contact
//                   </label>
//                   <select
//                     id="purpose"
//                     name="purpose"
//                     value={formData.purpose}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
//                   >
//                     <option value="marriage">Marriage Proposal</option>
//                     <option value="professional">Professional Inquiry</option>
//                     <option value="business">Business Opportunity</option>
//                     <option value="other">Other</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="message"
//                     className="block text-sm font-medium text-gray-700 mb-1"
//                   >
//                     Message *
//                   </label>
//                   <textarea
//                     id="message"
//                     name="message"
//                     required
//                     rows={5}
//                     value={formData.message}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
//                     placeholder="Please share your message, family details, or any questions you may have..."
//                   />
//                 </div>

//                 <Button
//                   type="submit"
//                   className="w-full justify-center"
//                   size="lg"
//                 >
//                   <Send className="w-4 h-4 mr-2" />
//                   Send Message
//                 </Button>

//                 <div className="text-center pt-4">
//                   <p className="text-sm text-gray-600 flex items-center justify-center">
//                     <Heart className="w-4 h-4 mr-1 text-red-500" />
//                     All inquiries will be responded to within 24 hours
//                   </p>
//                 </div>
//               </form>
//             </CardContent>
//           </Card>

//           {/* WhatsApp Contact */}
//           <Card padding="lg" hover className="mt-6 bg-green-50">
//             <CardContent>
//               <div className="text-center">
//                 <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
//                   <MessageCircle className="w-6 h-6 text-white" />
//                 </div>
//                 <h3 className="font-semibold text-gray-800 mb-2">
//                   WhatsApp Contact
//                 </h3>
//                 <p className="text-sm text-gray-600 mb-4">
//                   For immediate response, you can also contact via WhatsApp
//                 </p>
//                 <Button
//                   variant="outline"
//                   onClick={() =>
//                     window.open(
//                       `https://wa.me/${personalData.contacts[0].number.replace(
//                         /\D/g,
//                         ""
//                       )}`
//                     )
//                   }
//                   className="border-green-500 text-green-600 hover:bg-green-500 hover:text-white"
//                 >
//                   <MessageCircle className="w-4 h-4 mr-2" />
//                   Message on WhatsApp
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </Section>
//   );
// };

"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Heart,
  Download,
} from "lucide-react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { openWhatsApp, whatsappMessages } from "../../utils/whatsapp";
import { downloadPDFWithFeedback } from "../../utils/pdfDownload";

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    purpose: "marriage",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Marriage Proposal Interest - ${formData.name}`;
    const body = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Purpose: ${formData.purpose}

Message:
${formData.message}
    `;
    window.open(
      `mailto:hirenpithwa22@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`
    );
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleWhatsAppClick = (messageType = "marriageInquiry") => {
    openWhatsApp("9324643319", messageType);
  };

  const handleDownloadBiodata = () => {
    downloadPDFWithFeedback("Hiren_Pithva_Biodata.pdf");
  };

  const contacts = [
    { type: "Primary", number: "+91 9324643319", whatsapp: true },
    { type: "Secondary", number: "+91 9892215388", whatsapp: true },
    { type: "Alternate", number: "+91 9987250990", whatsapp: false },
  ];

  return (
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-blue-600 font-medium mb-2 text-sm uppercase tracking-wide">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            Contact Information
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Feel free to reach out for marriage proposals or professional
            opportunities
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            {/* Phone Numbers with WhatsApp */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-blue-700 mb-4 flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                Phone Numbers
              </h3>
              <div className="space-y-4">
                {contacts.map((contact, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div>
                      <p className="font-medium text-gray-800">
                        {contact.number}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="secondary" size="sm">
                          {contact.type}
                        </Badge>
                        {contact.whatsapp && (
                          <Badge
                            className="bg-green-100 text-green-800"
                            size="sm"
                          >
                            WhatsApp Available
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(`tel:${contact.number}`)}
                      >
                        Call
                      </Button>
                      {contact.whatsapp && (
                        <Button
                          size="sm"
                          onClick={() => handleWhatsAppClick("marriageInquiry")}
                          className="bg-green-500 hover:bg-green-600"
                        >
                          <MessageCircle className="w-3 h-3 mr-1" />
                          WhatsApp
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Email & Location */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-blue-700 mb-4 flex items-center">
                <Mail className="w-5 h-5 mr-2" />
                Email & Location
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <span className="text-gray-800">
                      hirenpithwa22@gmail.com
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      window.open("mailto:hirenpithwa22@gmail.com")
                    }
                  >
                    Email
                  </Button>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <span className="text-gray-800">Mumbai, India</span>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800">Current</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-4 h-4 text-green-600" />
                    <span className="text-gray-800">
                      Bhesan, Junagadh, Gujarat
                    </span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Native</Badge>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-blue-700 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Button
                  className="w-full justify-center bg-blue-600 hover:bg-blue-700"
                  onClick={() => window.open(`tel:+919324643319`)}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-center"
                  onClick={() => window.open(`mailto:hirenpithwa22@gmail.com`)}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Send Email
                </Button>

                <Button
                  className="w-full justify-center bg-green-500 hover:bg-green-600"
                  onClick={() => handleWhatsAppClick("marriageInquiry")}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp Message
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-center border-purple-500 text-purple-600 hover:bg-purple-500 hover:text-white"
                  onClick={handleDownloadBiodata}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Biodata PDF
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form & WhatsApp Options */}
          <div className="space-y-6">
            {/* WhatsApp Message Options */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-green-700 mb-4 flex items-center">
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Message Options
              </h3>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-medium text-gray-800 mb-2">
                    Marriage Inquiry
                  </h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Pre-written message for marriage proposal discussion
                  </p>
                  <Button
                    size="sm"
                    onClick={() => handleWhatsAppClick("marriageInquiry")}
                    className="bg-green-500 hover:bg-green-600 w-full"
                  >
                    Send Marriage Inquiry
                  </Button>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-medium text-gray-800 mb-2">
                    Professional Inquiry
                  </h4>
                  <p className="text-sm text-gray-600 mb-3">
                    For business or career-related discussions
                  </p>
                  <Button
                    size="sm"
                    onClick={() => handleWhatsAppClick("professionalInquiry")}
                    className="bg-green-500 hover:bg-green-600 w-full"
                  >
                    Send Professional Inquiry
                  </Button>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-medium text-gray-800 mb-2">
                    General Contact
                  </h4>
                  <p className="text-sm text-gray-600 mb-3">
                    For any other questions or discussions
                  </p>
                  <Button
                    size="sm"
                    onClick={() => handleWhatsAppClick("generalInquiry")}
                    className="bg-green-500 hover:bg-green-600 w-full"
                  >
                    Send General Message
                  </Button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-blue-700 mb-4 flex items-center">
                <Send className="w-5 h-5 mr-2" />
                Send a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label
                    htmlFor="purpose"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Purpose of Contact
                  </label>
                  <select
                    id="purpose"
                    name="purpose"
                    value={formData.purpose}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="marriage">Marriage Proposal</option>
                    <option value="professional">Professional Inquiry</option>
                    <option value="business">Business Opportunity</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Please share your message, family details, or any questions you may have..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full justify-center bg-blue-600 hover:bg-blue-700"
                  size="lg"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>

                <div className="text-center pt-4">
                  <p className="text-sm text-gray-600 flex items-center justify-center">
                    <Heart className="w-4 h-4 mr-1 text-red-500" />
                    All inquiries will be responded to within 24 hours
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
