import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "StudySprint",
  description: "Calm flashcards with Leitner boxes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen text-stone-900 antialiased`}
      >
        <header className="sticky top-0 z-10 border-b border-stone-200/70 bg-cream/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-bold tracking-tight text-stone-900">
              StudySprint
            </Link>
            <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-ink-soft ring-1 ring-stone-200">
              Leitner boxes
            </span>
          </div>
        </header>
        <main className="mx-auto max-w-3xl px-4 py-8 pb-16">{children}</main>
      </body>
    </html>
  );
}
