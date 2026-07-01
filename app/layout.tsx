import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Marcellus, Jost } from "next/font/google";
import "./globals.css";
import { WEDDING } from "@/lib/constants";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-marcellus",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://karan-weds-maitri.example.com"),
  title: `${WEDDING.coupleLine} — Wedding Invitation`,
  description: `Join us in celebrating the wedding of ${WEDDING.coupleLine} on ${WEDDING.dateLabel}. ${WEDDING.hashtag}`,
  openGraph: {
    title: `${WEDDING.coupleLine} — Wedding Invitation`,
    description: `${WEDDING.dayLabel}, ${WEDDING.dateLabel}`,
    images: ["/images/couple.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1A130D",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${marcellus.variable} ${jost.variable}`}
    >
      <body className="is-locked font-serif antialiased">{children}</body>
    </html>
  );
}
