// WhatsApp utility functions

// Generate WhatsApp link with message
export const generateWhatsAppLink = (phoneNumber, message = "") => {
  // Remove all non-digit characters from phone number
  const cleanedPhone = phoneNumber.replace(/\D/g, "");

  // Ensure it starts with country code (91 for India)
  const formattedPhone = cleanedPhone.startsWith("91")
    ? cleanedPhone
    : `91${cleanedPhone}`;

  // Encode the message for URL
  const encodedMessage = encodeURIComponent(message);

  // Return WhatsApp URL
  return `https://wa.me/${formattedPhone}${
    message ? `?text=${encodedMessage}` : ""
  }`;
};

// Predefined messages for different purposes
export const whatsappMessages = {
  marriageInquiry: `🙏 Namaste,
  
  I am interested in Hiren Pithva's marriage proposal. Could you please share more details about:
  
  • Family background
  • Suitable meeting time  
  • Any specific requirements
  
  Looking forward to hearing from you.
  
  Best regards`,

  professionalInquiry: `Hello,
  
  I came across Hiren Pithva's professional profile and would like to discuss:
  
  • Business opportunities
  • Professional collaboration
  • Career-related matters
  
  Please let me know the best time to connect.
  
  Thank you`,

  generalInquiry: `Hello,
  
  I would like to get in touch regarding Hiren Pithva's profile. Please let me know the convenient time to discuss further.
  
  Thank you`,
};

// Open WhatsApp with specific message
export const openWhatsApp = (phoneNumber, messageType = "generalInquiry") => {
  const message = whatsappMessages[messageType];
  const whatsappUrl = generateWhatsAppLink(phoneNumber, message);
  window.open(whatsappUrl, "_blank");
};

// Copy WhatsApp link to clipboard
export const copyWhatsAppLink = async (
  phoneNumber,
  messageType = "generalInquiry"
) => {
  const message = whatsappMessages[messageType];
  const whatsappUrl = generateWhatsAppLink(phoneNumber, message);

  try {
    await navigator.clipboard.writeText(whatsappUrl);
    return true;
  } catch (err) {
    console.error("Failed to copy WhatsApp link:", err);
    return false;
  }
};
