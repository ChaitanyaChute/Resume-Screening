import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { IBM_Plex_Mono, Plus_Jakarta_Sans, Sora, Syne } from "next/font/google";
import "./globals.css";

export const metadata = {
  title: "AI Based Resume Screening Assistant",
  description: "RAG based application using LLMs to shortlist resumes according to job description relevance.",
};

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  display: "swap",
});

const displayFont = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  display: "swap",
});

const heroFont = Syne({
  subsets: ["latin"],
  variable: "--font-hero",
  display: "swap",
  weight: ["600", "700", "800"],
  style: ["normal"],
});

const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${bodyFont.variable} ${displayFont.variable} ${heroFont.variable} ${monoFont.variable} min-h-screen flex flex-col pt-20 text-[hsl(var(--foreground))] selection:bg-sky-500/35`}
      >
        <Navbar />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
