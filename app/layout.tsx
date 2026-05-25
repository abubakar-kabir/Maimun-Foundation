import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";



export const metadata: Metadata = {
  title: "Maimun Health Care Foundation",
  description: "Free skincare treatments and dermatology services for the less privileged in Kaduna, Nigeria.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0D9488" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="MHF" />
        <link rel="apple-touch-icon" href="/images/logo.png" />
      </head>
      <body>
        <Navbar/>
        {children}
        <Footer/>
        </body>
    </html>
  );
}
