import {
  IBM_Plex_Mono,
  IBM_Plex_Sans_Thai,
  Inter,
  Inter_Tight,
} from "next/font/google";
import "./globals.css";
import Providers from "./components/Providers";
import Navbar from "./components/Navbar";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: "400",
});

// Inter has no Thai glyphs, so Thai text falls through to this one
const plexThai = IBM_Plex_Sans_Thai({
  variable: "--font-plex-thai",
  subsets: ["thai"],
  weight: ["400", "500", "600"],
});

const title = "Wongsathorn Phumthong | Software Developer นนทบุรี";
const description =
  "พอร์ตโฟลิโอของนักพัฒนาซอฟต์แวร์ที่เข้าใจโจทย์ธุรกิจ รวมผลงานเว็บแอป ประสบการณ์ และทักษะการพัฒนาระบบเว็บ";
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata = {
  // Vercel sets the host. Link previews need absolute image addresses.
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "th_TH", images: ["/share.png"] },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  themeColor: "#F7F7F4",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="th"
      data-scroll-behavior="smooth" // lets Next.js jump to the top on page changes
      className={`${interTight.variable} ${inter.variable} ${plexMono.variable} ${plexThai.variable}`}
    >
      <body>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
