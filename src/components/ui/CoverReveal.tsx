"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function CoverReveal() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Disable scroll while opening
    document.body.style.overflow = "hidden";
    
    const timer = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "auto";
    }, 2000); // 2 second display

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#2A0812] text-[#FAF7F2]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100vh" }}
          transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Logo animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <h1 className="font-serif text-6xl tracking-widest text-[#C4A66B] mb-4 relative">
              <span className="opacity-80">A</span>
              <span className="absolute left-4 top-2 mix-blend-screen opacity-90">G</span>
            </h1>
            <div className="w-[1px] h-12 bg-gradient-to-b from-[#C4A66B] to-transparent mt-4" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
