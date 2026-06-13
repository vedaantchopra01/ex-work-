"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function About() {
  return (
    <section className="py-48 px-4 md:px-8 max-w-[1400px] mx-auto relative overflow-hidden">
      {/* Background depth element */}
      <div className="absolute right-0 bottom-0 w-[40vw] h-[40vw] bg-accent/5 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        <motion.div 
          className="lg:col-span-5 relative aspect-[3/4] w-full mx-auto lg:mx-0 overflow-hidden rounded-2xl glass-panel p-2 shadow-2xl"
          initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
          whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative w-full h-full rounded-xl overflow-hidden">
            <Image 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop"
              alt="Aayesha Gupta Portrait"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 hover:scale-105"
              unoptimized
            />
          </div>
          <div className="absolute inset-0 border border-ivory/10 rounded-2xl m-2 z-10 pointer-events-none" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center relative z-10"
        >
          <span className="font-sans text-gold text-xs tracking-[0.4em] uppercase mb-8">About the Author</span>
          <h2 className="font-serif text-6xl md:text-7xl lg:text-[5rem] text-primary dark:text-ivory mb-12 leading-[1.1] drop-shadow-sm">
            Distilling complexity into <span className="italic text-accent">clarity</span>.
          </h2>
          
          <div className="font-cormorant text-2xl lg:text-3xl leading-[1.6] space-y-8 opacity-90 max-w-3xl">
            <p>
              Aayesha Gupta is an award-winning writer and researcher specializing in the intersection of business strategy, emerging technology, and human culture. 
            </p>
            <p className="opacity-80">
              With over a decade of experience analyzing market shifts and advising startups, her work brings a unique multidisciplinary lens to the challenges of the modern economy. Her essays have been featured in top-tier publications, helping leaders make sense of an increasingly noisy world.
            </p>
          </div>
          
          <motion.button 
            data-cursor-interactive
            className="mt-16 self-start border border-primary/30 dark:border-ivory/30 text-primary dark:text-ivory px-10 py-4 rounded-full font-sans uppercase tracking-[0.2em] text-xs hover:bg-primary hover:text-ivory dark:hover:bg-ivory dark:hover:text-background transition-colors duration-500"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Read Full Biography
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
