import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL("https://hiren-pithva-portfolio.vercel.app"),
  title: "Hiren Pithva - Chef & Business Owner | Marriage Biodata & Portfolio",
  description:
    "Professional Chef and Business Owner from Mumbai. Bachelor in Hotel and Tourism Management. Owner of JAI KHODIYAR FABRICATORS. Marriage biodata and professional portfolio.",
  keywords:
    "Hiren Pithva, Chef, Mumbai, Marriage Biodata, Portfolio, Hotel Management, JAI KHODIYAR FABRICATORS",
  openGraph: {
    title: "Hiren Pithva - Chef & Business Owner",
    description: "Professional Chef and Business Owner from Mumbai",
    type: "website",
    locale: "en_US",
    siteName: "Hiren Pithva Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hiren Pithva - Chef & Business Owner",
    description: "Professional Chef and Business Owner from Mumbai",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-gray-50`}>
        {children}
      </body>
    </html>
  );
}
