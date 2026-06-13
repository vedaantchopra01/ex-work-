"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function Contact() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <footer className="py-24 px-4 md:px-8 bg-background border-t border-primary/10">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-5xl md:text-7xl text-primary mb-6">Let's Collaborate</h2>
          <p className="font-cormorant text-2xl opacity-80 max-w-lg mx-auto mb-12">
            Available for editorial commissions, strategic consulting, and speaking engagements.
          </p>
          
          <a 
            href="mailto:hello@aayeshagupta.com"
            className="group inline-flex items-center gap-4 text-2xl md:text-4xl font-sans tracking-tight text-accent hover:text-primary transition-colors duration-300 mb-24"
          >
            hello@aayeshagupta.com
            <ArrowUpRight className="w-8 h-8 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300" />
          </a>
        </motion.div>

        <div className="w-full flex flex-col md:flex-row justify-between items-center pt-8 border-t border-primary/10 font-sans text-xs uppercase tracking-widest opacity-60">
          <p>&copy; {new Date().getFullYear()} Aayesha Gupta. All Rights Reserved.</p>
          
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-accent transition-colors">Substack</a>
            <a href="#" className="hover:text-accent transition-colors">Twitter</a>
          </div>

          {mounted && (
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="mt-4 md:mt-0 hover:text-accent transition-colors"
            >
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
