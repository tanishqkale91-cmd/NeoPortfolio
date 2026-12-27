import type { Metadata, Viewport } from "next";
import {
  Anton,
  IBM_Plex_Sans,
  Noto_Serif,
  Noto_Serif_JP,
} from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const notoSerif = Noto_Serif({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-noto-serif",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const notoSerifJP = Noto_Serif_JP({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-noto-serif-jp",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "KAGE (影) — Tanishq Kale | Software Developer & Creative Engineer",
  description:
    "Neo-brutalist Japanese manga editorial portfolio of Tanishq Kale — Software Developer & Creative Engineer at Ramdeobaba University (RBU).",
  openGraph: {
    title: "KAGE (影) — Tanishq Kale",
    description:
      "An interactive Japanese illustrated journal chronicling engineering discipline, craft, projects, and journey.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F0E8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={[
        anton.variable,
        notoSerif.variable,
        ibmPlexSans.variable,
        notoSerifJP.variable,
        "h-full antialiased",
      ].join(" ")}
    >
      <head>
        {/* Synchronous Frame-0 seal: keeps portfolio hidden and curtain pinned even before external CSS parses */}
        <style>{`
          [data-kage-shell][data-revealed="false"]{opacity:0!important;visibility:hidden!important;pointer-events:none!important}
          [data-kage-loader]{position:fixed;inset:0;z-index:9999;overflow:hidden}
        `}</style>
      </head>
      <body className="kage-paper-surface min-h-full flex flex-col bg-[#F7F0E8] text-[#211C26] selection:bg-[#7654A8] selection:text-[#F7F0E8]">
        {children}
      </body>
    </html>
  );
}
