"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MoreHorizontal } from "lucide-react";

export function Header() {
  const links = ["HOME", "ABOUT", "WRITING", "PUBLICATIONS", "PHILOSOPHY", "CONTACT"];

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex items-center justify-between pointer-events-none mix-blend-difference text-[#FAF7F2]">
      {/* Logo */}
      <div className="font-serif text-3xl tracking-widest relative text-[#C4A66B] pointer-events-auto cursor-pointer">
        <span className="opacity-80">A</span>
        <span className="absolute left-3 top-1 mix-blend-screen opacity-90">G</span>
      </div>

      {/* Center Nav */}
      <nav className="hidden lg:flex items-center gap-10 font-sans text-[10px] tracking-[0.2em] uppercase pointer-events-auto">
        {links.map((link, i) => (
          <Link key={link} href="#" className="relative group hover:text-[#C4A66B] transition-colors">
            {link}
            {i === 0 && (
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#FAF7F2] rounded-full" />
            )}
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#C4A66B] rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
          </Link>
        ))}
      </nav>

      {/* Right Actions */}
      <div className="flex items-center gap-4 pointer-events-auto">
        <button className="hidden md:block border border-[#FAF7F2]/30 px-6 py-2 rounded-sm font-sans text-[10px] tracking-[0.2em] uppercase hover:bg-[#FAF7F2] hover:text-[#2A0812] transition-colors duration-300">
          Work With Me
        </button>
        <button className="w-10 h-10 border border-[#FAF7F2]/30 rounded-full flex items-center justify-center hover:bg-[#FAF7F2] hover:text-[#2A0812] transition-colors duration-300">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
