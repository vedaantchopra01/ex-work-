import { CoverReveal } from "@/components/ui/CoverReveal";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { FeaturedWriting } from "@/components/sections/FeaturedWriting";
import { Categories } from "@/components/sections/Categories";
import { PhilosophyQuote } from "@/components/sections/PhilosophyQuote";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#2A0812] text-[#FAF7F2] transition-colors duration-500 selection:bg-[#C4A66B] selection:text-[#2A0812] overflow-hidden">
      <CoverReveal />
      <Header />
      <Hero />
      <FeaturedWriting />
      <PhilosophyQuote />
      <Categories />
      <About />
      <Testimonials />
      <Contact />
    </main>
  );
}
