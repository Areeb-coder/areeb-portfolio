import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Areeb Khalid — Software Engineer & Creative Technologist",
  description: "Selected engineering work, experiments, and notes from Areeb Khalid — software engineer exploring AI, intelligent systems, and creative development.",
  metadataBase: new URL("https://areeb-coder.github.io"),
  openGraph: {
    title: "Areeb Khalid — Software Engineer & Creative Technologist",
    description: "I build software, explore intelligent systems, and turn ideas into working tools.",
    type: "website"
  }
};

export const viewport: Viewport = { themeColor: "#10110f", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
