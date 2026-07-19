import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import { LanguageProvider } from "./components/LanguageProvider";

export const metadata: Metadata = {
  title: "Listicle Admin — Elevate Group",
  description:
    "Admin tool to generate and manage static pre-landing listicles orchestrated with n8n.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-black">
        <LanguageProvider>
          {/* ---- Navigation Bar ---- */}
          <Navbar />

          {/* ---- Main Content ---- */}
          <main className="flex-1 w-full">{children}</main>

          {/* ---- Footer ---- */}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}

// Footer as a separate client island to consume the language context
import FooterClient from "./components/Footer";
function Footer() {
  return <FooterClient />;
}
