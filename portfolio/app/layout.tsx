import type { Metadata } from "next";
import { Inter } from "next/font/google"
import { NavBar } from "./components/NavBar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "Fariha - Front-end Engineer",
  description: "React + TypeScript + Next.js · Portfolio · Based in Beijing · Relocating to Leeds, UK.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-gray-50 text-gray-900`}
      >
        <NavBar></NavBar>
        <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
