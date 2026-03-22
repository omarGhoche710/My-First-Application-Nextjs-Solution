// import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cairo = Cairo({
  subsets: ["latin", "arabic"],
  weight: ["200", "300", "400", "600", "700"],
  variable: "--font-cairo",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`flex flex-col min-h-screen ${cairo.variable} antialiased`}
      >
        <Navbar />
        <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
