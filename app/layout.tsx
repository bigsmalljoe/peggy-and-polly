import type { Metadata } from "next";
import "./globals.css";
import { Playfair_Display, Inter } from "next/font/google";
import LenisProvider from "@/components/LenisProvider";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Peggy & Polly — Bespoke Watercolour Stationery",
  description: "Hand-painted, bespoke stationery and invitations crafted with care in Sydney.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable} font-sans antialiased`}>
        <LenisProvider>
          <header className="sticky top-0 z-40 backdrop-blur bg-[rgba(250,246,241,0.7)] border-b border-neutral-200">
            <nav className="container-edge flex h-16 items-center justify-between">
              <a className="font-display text-xl tracking-tight" href="/">Peggy & Polly</a>
              <div className="hidden md:flex gap-6 text-sm">
                <a href="#work">Work</a>
                <a href="/about">About</a>
                <a href="#process">Process</a>
                <a href="#enquire" className="btn">Enquire</a>
              </div>
            </nav>
          </header>
          {children}
          <footer className="mt-24 border-t border-neutral-200 bg-canvas-wash/40">
            <div className="container-edge py-12 grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-display text-2xl">Join the list</h3>
                <p className="prose-p mt-2">Occasional notes on art, paper, and events.</p>
                <form className="mt-4 flex gap-2">
                  <input className="flex-1 rounded-2xl border border-neutral-300 px-4 py-2" placeholder="you@email.com" />
                  <button className="btn">Subscribe</button>
                </form>
              </div>
              <div className="text-sm text-neutral-600">
                <p>© {new Date().getFullYear()} Peggy & Polly. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </LenisProvider>
      </body>
    </html>
  );
}
