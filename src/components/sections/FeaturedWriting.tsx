"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import Image from "next/image";

export function FeaturedWriting() {
  return (
    <section className="py-24 px-8 md:px-16 lg:px-24 bg-[#0a0204] text-[#FAF7F2] border-t border-white/5 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column - Titles */}
        <div className="lg:col-span-3 flex flex-col justify-between h-full pt-4">
          <div>
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#C4A66B] mb-4 block">Featured</span>
            <h2 className="font-serif text-5xl md:text-6xl text-[#FAF7F2] mb-6 tracking-tight">Writing</h2>
            <p className="font-cormorant text-xl opacity-80 max-w-[200px] mb-12">
              Curated perspectives on the ideas shaping our world today.
            </p>
          </div>
          
          <button className="group flex items-center gap-4 font-sans text-[10px] tracking-[0.2em] uppercase text-[#C4A66B] hover:text-[#FAF7F2] transition-colors mt-auto mb-8">
            View All Writing
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        {/* Center Column - Main Card */}
        <motion.div 
          className="lg:col-span-5 relative rounded-md border border-white/10 overflow-hidden group cursor-pointer bg-[#2A0812] aspect-[4/5] flex flex-col justify-between p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          {/* Main Image Overlay */}
          <div className="absolute inset-0 z-0">
            <Image 
              src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop" // AI Face representation
              alt="AI Face"
              fill
              className="object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000 mix-blend-screen grayscale"
              style={{ filter: "sepia(1) hue-rotate(320deg) saturate(3)" }}
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0204] via-transparent to-transparent opacity-80" />
          </div>

          <div className="relative z-10 flex justify-between items-start w-full">
            <span className="font-sans text-[9px] tracking-[0.2em] uppercase opacity-70">AI & Business</span>
          </div>

          <div className="relative z-10">
            <h3 className="font-serif text-4xl md:text-5xl leading-[1.1] mb-6">
              The Future of AI in Strategic Consulting
            </h3>
            <p className="font-cormorant text-xl opacity-80 mb-12 max-w-sm">
              Exploring how artificial intelligence is reshaping decision-making, strategy, and the future of consulting.
            </p>
            
            <div className="flex justify-between items-center w-full mt-8 border-t border-white/10 pt-6">
              <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#C4A66B]">8 Min Read</span>
              <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-[#FAF7F2] group-hover:text-[#0a0204] transition-colors">
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Side Cards */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {[
            { tag: "Economics", title: "Navigating the New Economic Paradigm", time: "6 Min Read", img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800&auto=format&fit=crop" },
            { tag: "Culture", title: "Cultural Shifts in the Modern Workspace", time: "5 Min Read", img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop" },
            { tag: "Startups", title: "Building Resilient Startups in 2026", time: "10 Min Read", img: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=1200&auto=format&fit=crop" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              className="relative rounded-md border border-white/10 overflow-hidden group cursor-pointer bg-[#2A0812] h-[160px] p-6 flex flex-col justify-between"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
            >
              <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity">
                 <Image 
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-1000 grayscale"
                  style={{ filter: "sepia(1) hue-rotate(320deg) saturate(3)" }}
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0204] via-[#0a0204]/80 to-transparent" />
              </div>

              <div className="relative z-10 w-2/3">
                <span className="font-sans text-[8px] tracking-[0.2em] uppercase opacity-60 mb-2 block">{item.tag}</span>
                <h4 className="font-serif text-xl leading-tight mb-2">{item.title}</h4>
              </div>

              <div className="relative z-10 flex justify-between items-end w-full">
                <span className="font-sans text-[8px] tracking-[0.2em] uppercase text-[#C4A66B] mt-auto">{item.time}</span>
                <div className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-[#FAF7F2] group-hover:text-[#0a0204] transition-colors absolute right-0 bottom-0">
                  <ChevronRight className="w-3 h-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
