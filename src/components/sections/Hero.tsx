"use client";

import { useRef, useEffect } from "react";
import { HeroCanvas } from "@/components/3d/HeroCanvas";
import { ArrowRight, Globe } from "lucide-react";
import gsap from "gsap";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Initial GSAP reveal animations
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      
      tl.from(".hero-element", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        delay: 0.5
      });
      
      tl.from(".hero-cursive", {
        scale: 0.8,
        opacity: 0,
        rotation: -5,
        duration: 1,
        ease: "back.out(1.5)"
      }, "-=0.8");
      
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-[#2A0812] text-[#FAF7F2]">
      {/* Subtle deep red radial gradient background matching image */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#4A1022] via-[#2A0812] to-[#1a050b] -z-20" />
      
      {/* 3D Canvas Container - Right Side */}
      <div className="absolute right-0 top-0 w-[60%] h-full z-0 pointer-events-none mix-blend-screen opacity-90">
        <HeroCanvas />
      </div>

      <div className="relative z-10 w-full h-full flex flex-col justify-center px-8 md:px-16 lg:px-24">
        
        {/* Left Pagination Bar */}
        <div className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 text-[10px] font-sans tracking-widest opacity-50">
          <span>01</span>
          <div className="w-[1px] h-24 bg-current opacity-30" />
          <span>05</span>
        </div>

        {/* Main Content Area */}
        <div className="max-w-2xl mt-12 md:mt-0 pl-8 md:pl-12 relative">
          
          <p className="hero-element font-sans text-[9px] md:text-[11px] tracking-[0.3em] uppercase text-[#C4A66B] mb-8">
            Writer &bull; Researcher &bull; Storyteller
          </p>

          <div className="hero-element relative mb-8">
            <h1 className="font-serif text-[5rem] md:text-[7rem] lg:text-[8rem] leading-[0.9] tracking-tight">
              Aayesha<br/>Gupta
            </h1>
            {/* Cursive overlay */}
            <div className="hero-cursive absolute right-0 md:right-12 bottom-4 md:bottom-8 font-cormorant italic text-[#C4A66B] text-3xl md:text-5xl -rotate-6">
              ideas<br/><span className="ml-8">insights</span><br/><span className="ml-16">impact</span>
            </div>
          </div>

          <p className="hero-element font-cormorant text-xl md:text-2xl text-white/80 max-w-md leading-relaxed mb-12">
            Exploring the hidden architectures of business, technology, culture, and society through thoughtful, narrative-driven writing.
          </p>

          <button
            data-cursor-interactive
            className="hero-element group flex items-center gap-6 border border-white/20 px-8 py-4 text-[10px] md:text-[11px] font-sans tracking-[0.2em] uppercase hover:bg-white hover:text-[#2A0812] transition-all duration-500"
          >
            Discover My Writing
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
          </button>
        </div>
        
        {/* Bottom Bar */}
        <div className="absolute bottom-8 left-8 md:left-24 right-8 md:right-24 flex justify-between items-end pointer-events-none">
          <div className="hero-element flex items-center gap-3">
            <div className="w-5 h-8 border border-white/30 rounded-full flex justify-center pt-2">
              <div className="w-1 h-1 bg-white/60 rounded-full animate-bounce" />
            </div>
            <span className="font-sans text-[9px] tracking-[0.2em] uppercase opacity-60">Scroll to explore</span>
          </div>
          
          <div className="hero-element flex items-center gap-4 text-right">
            <div className="flex flex-col gap-1 font-sans text-[9px] tracking-[0.2em] uppercase opacity-60">
              <span>Based in India</span>
              <span>Writing for the World</span>
            </div>
            <Globe className="w-8 h-8 text-[#C4A66B] opacity-80" />
          </div>
        </div>

      </div>
    </section>
  );
}
