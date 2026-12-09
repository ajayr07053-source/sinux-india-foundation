import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sinux India Foundation | सेवा, शिक्षा, सशक्तिकरण और गौसेवा",
  description: "Sinux India Foundation — लखीमपुर खीरी, उत्तर प्रदेश में गौसेवा, पशु कल्याण, शिक्षा और सामुदायिक स्वास्थ्य के लिए कार्यरत Section 8 संस्था।",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="hi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
