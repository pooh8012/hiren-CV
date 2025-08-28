// Application Constants
export const APP_CONFIG = {
  name: "Hiren Pithva Portfolio",
  version: "1.0.0",
  description: "Marriage Biodata & Professional Portfolio",
  author: "Hiren Pravin Pithva",
  email: "hirenpithwa22@gmail.com",
  phone: "+91 9324643319",
};

// Breakpoints for responsive design
export const BREAKPOINTS = {
  mobile: 375,
  tablet: 768,
  desktop: 1024,
  large: 1920,
};

// Animation timings
export const ANIMATIONS = {
  fast: "200ms",
  normal: "300ms",
  slow: "500ms",
};

// Colors (matching Tailwind config)
export const COLORS = {
  primary: {
    50: "#f0f9ff",
    100: "#e0f2fe",
    200: "#bae6fd",
    300: "#7dd3fc",
    400: "#38bdf8",
    500: "#0ea5e9",
    600: "#456882",
    700: "#1B3C53",
    800: "#075985",
    900: "#0c4a6e",
  },
  secondary: {
    50: "#f8fafc",
    100: "#f1f5f9",
    200: "#e2e8f0",
    300: "#cbd5e1",
    400: "#94a3b8",
    500: "#456882",
    600: "#475569",
    700: "#334155",
    800: "#1e293b",
    900: "#0f172a",
  },
  accent: {
    50: "#fefdfb",
    100: "#fef9f4",
    200: "#fdf2e9",
    300: "#fbe8d4",
    400: "#f7d6b5",
    500: "#D2C1B6",
    600: "#e2a370",
    700: "#d4854d",
    800: "#b06934",
    900: "#8e5529",
  },
  light: "#F9F3EF",
  dark: "#1B3C53",
};

// Social media links (if needed in future)
export const SOCIAL_LINKS = {
  email: "mailto:hirenpithwa22@gmail.com",
  phone: "tel:+919324643319",
  whatsapp: "https://wa.me/919324643319",
};

// Navigation items
export const NAV_ITEMS = [
  { name: "Home", href: "hero" },
  { name: "About", href: "about" },
  { name: "Family", href: "family" },
  { name: "Experience", href: "experience" },
  { name: "Partner Preferences", href: "preferences" },
  { name: "Contact", href: "contact" },
];

// Form validation rules
export const VALIDATION_RULES = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 50,
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  phone: {
    required: true,
    pattern: /^[\+]?[1-9][\d]{0,15}$/,
  },
  message: {
    required: true,
    minLength: 10,
    maxLength: 500,
  },
};

// SEO Meta data
export const SEO_DATA = {
  title: "Hiren Pithva - Chef & Business Owner | Marriage Biodata & Portfolio",
  description:
    "Professional Chef and Business Owner from Mumbai. Bachelor in Hotel and Tourism Management. Owner of JAI KHODIYAR FABRICATORS. Marriage biodata and professional portfolio.",
  keywords: [
    "Hiren Pithva",
    "Chef",
    "Mumbai",
    "Marriage Biodata",
    "Portfolio",
    "Hotel Management",
    "JAI KHODIYAR FABRICATORS",
    "Gujarati Family",
    "Professional Chef",
    "Business Owner",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hiren-pithva-portfolio.vercel.app",
    siteName: "Hiren Pithva Portfolio",
  },
};
