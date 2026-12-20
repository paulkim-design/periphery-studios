import type React from "react";
import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Providers } from "./providers";
import ChatWidget from "@/components/chat/chat-widget";
import CookieConsent from "@/components/cookie-consent";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  ),
  title: "Periphery Studios",
  description: "Narrative through nuance",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${fraunces.variable} ${inter.className} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <Providers>
            <div className="min-h-screen flex flex-col">
              <Header className="sticky top-0 z-10" />
              <main className="flex-1">{children}</main>
              <Footer />
              <ChatWidget />
            </div>
            <CookieConsent />
            <Toaster position="bottom-center" />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
