import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Areeb Khalid — Software Engineer & Creative Technologist",
  description: "Areeb Khalid builds intelligent systems, useful software, and memorable digital experiences across AI, full-stack engineering, and creative technology.",
  openGraph: {
    title: "Areeb Khalid — Software Engineer & Creative Technologist",
    description: "I build things that think, work and feel — intelligent systems, useful software and memorable digital experiences.",
    type: "website"
  }
};

export const viewport: Viewport = { themeColor: "#10130d", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
