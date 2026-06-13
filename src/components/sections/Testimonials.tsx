"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    quote: "Aayesha has an extraordinary ability to distill complex macroeconomic trends into actionable insights. Her writing is required reading for our strategy team.",
    author: "Elena Rostova",
    role: "Partner, Global Consulting Group"
  },
  {
    id: 2,
    quote: "One of the most lucid and compelling voices on the intersection of artificial intelligence and human culture today.",
    author: "David Chen",
    role: "Editor-in-Chief, Tech Forward"
  },
  {
    id: 3,
    quote: "Her essays don't just observe the startup ecosystem; they actively shape how founders think about resilience and growth.",
    author: "Sarah Jenkins",
    role: "Venture Capitalist"
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section className="py-32 px-4 md:px-8 bg-neutral-100 dark:bg-neutral-900 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <Quote className="absolute -top-10 -left-10 w-96 h-96 text-primary/5 -rotate-12" />
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <h2 className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-16">Praise & Recognition</h2>
        
        <div className="relative min-h-[300px] flex items-center justify-center">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              className="absolute w-full"
              initial={{ opacity: 0, x: 100 }}
              animate={{ 
                opacity: currentIndex === i ? 1 : 0, 
                x: currentIndex === i ? 0 : currentIndex > i ? -100 : 100,
                pointerEvents: currentIndex === i ? "auto" : "none"
              }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-serif text-3xl md:text-5xl text-primary leading-tight mb-12">
                "{t.quote}"
              </p>
              <div className="font-sans uppercase tracking-widest">
                <p className="text-sm font-semibold mb-1">{t.author}</p>
                <p className="text-xs text-accent">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center gap-4 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-12 h-1 rounded-full transition-colors duration-300 ${
                currentIndex === i ? "bg-accent" : "bg-primary/20"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
