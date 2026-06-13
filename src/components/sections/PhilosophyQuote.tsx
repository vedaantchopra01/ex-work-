"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function PhilosophyQuote() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 20%"]
  });

  const words = "Great writing doesn't just explain the world; it shapes the way we think about the future.".split(" ");

  return (
    <section ref={containerRef} className="py-48 px-4 md:px-8 relative flex items-center justify-center min-h-[80vh] overflow-hidden">
      {/* Deep glow background */}
      <div className="absolute inset-0 flex items-center justify-center -z-10 pointer-events-none">
        <div className="w-[80vw] h-[80vw] md:w-[50vw] md:h-[50vw] bg-primary/20 rounded-full blur-[100px] md:blur-[150px] mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center glass-panel p-12 md:p-24 rounded-[3rem] shadow-2xl">
        <h2 className="font-serif text-5xl md:text-7xl lg:text-[6rem] leading-[1.1] flex flex-wrap justify-center gap-x-4 gap-y-2 md:gap-y-4 tracking-tight">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + (1 / words.length);
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
            
            return (
              <motion.span key={i} style={{ opacity }} className="inline-block drop-shadow-md">
                {word}
              </motion.span>
            );
          })}
        </h2>
        
        <motion.p 
          className="mt-20 font-sans uppercase tracking-[0.3em] text-xs md:text-sm text-gold"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          — Aayesha Gupta
        </motion.p>
      </div>
    </section>
  );
}
