"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Business", "Technology", "Consulting", "Startups", "Economics", "AI", "Culture"];

const dummyPosts = [
  { id: 1, title: "The AI Revolution in Strategic Consulting", category: "AI" },
  { id: 2, title: "Startup Ecosystems in 2026", category: "Startups" },
  { id: 3, title: "Macroeconomic Trends and Cultural Shifts", category: "Economics" },
  { id: 4, title: "Digital Transformation as a Culture Problem", category: "Culture" },
  { id: 5, title: "Next-Gen Tech Paradigms", category: "Technology" },
  { id: 6, title: "Leadership in the Consulting World", category: "Consulting" },
  { id: 7, title: "Business Strategy for the Modern Age", category: "Business" },
];

export function Categories() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = activeCategory === "All" 
    ? dummyPosts 
    : dummyPosts.filter(post => post.category === activeCategory);

  return (
    <section className="py-24 px-4 md:px-8 bg-neutral-900 text-ivory dark:bg-background dark:text-foreground">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="flex flex-wrap gap-4 mb-16 justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-6 py-2 rounded-full font-sans text-sm tracking-widest uppercase transition-colors ${
                activeCategory === cat ? "text-background" : "text-current hover:text-accent"
              }`}
            >
              {activeCategory === cat && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-accent rounded-full z-0"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </motion.div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post) => (
              <motion.div
                key={post.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer border-t border-white/20 pt-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="font-sans text-xs uppercase tracking-widest text-accent">
                    {post.category}
                  </span>
                  <span className="font-sans text-xs opacity-50">2026</span>
                </div>
                <h3 className="font-serif text-2xl group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
