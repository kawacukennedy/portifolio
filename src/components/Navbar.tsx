"use client";

import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 inset-x-0 z-50 backdrop-blur-sm border-b border-foreground/10 bg-background/70 rounded-2xl mx-2 my-2 overflow-hidden">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between opacity-0 translate-y-2 animate-[fadeInMove_.6s_ease-out_.2s_forwards]">
        <Link href="/" className="font-bold text-lg tracking-tight">
          Kennedy
        </Link>
        <div className="flex items-center gap-4">
          <Link href="#projects" className="hover:opacity-80 transition-opacity">Projects</Link>
          <Link href="#skills" className="hover:opacity-80 transition-opacity">Skills</Link>
          <Link href="#contact" className="hover:opacity-80 transition-opacity">Contact</Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}


