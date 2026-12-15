import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://bias.pub"),
  title: {
    default: "BIAS Apps — Get it Write.",
    template: "%s | BIAS",
  },
  description:
    "Writing and study apps for Apple devices. Writer 2.0 is available on the App Store. Study is in public beta. Script is coming soon for iPad and Mac.",
  openGraph: {
    title: "BIAS Apps — Get it Write.",
    description: "Writer, Study, and Script. Get it Write.",
    url: "https://bias.pub",
    siteName: "BIAS",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BIAS Apps — Get it Write.",
    description: "Writer, Study, and Script. Get it Write.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
