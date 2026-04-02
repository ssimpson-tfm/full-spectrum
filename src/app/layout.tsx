import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Full Spectrum Franchise Consulting | iFranchise Group · TopFire Media · FranDevCo",
  description:
    "State-of-the-art consulting, marketing, and development services for emerging and established franchisors. A portfolio of the franchise industry's most trusted brands.",
  openGraph: {
    title: "Full Spectrum Franchise Consulting",
    description:
      "The franchise industry's most comprehensive consulting, marketing, and development ecosystem.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${cormorant.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
