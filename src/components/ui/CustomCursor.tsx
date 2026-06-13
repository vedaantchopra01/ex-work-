"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) {
      if (cursorRef.current) cursorRef.current.style.display = "none";
      if (followerRef.current) followerRef.current.style.display = "none";
      document.body.style.cursor = "auto";
      return;
    }

    const cursor = cursorRef.current;
    const follower = followerRef.current;
    
    if (!cursor || !follower) return;

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
        ease: "power2.out",
      });

      gsap.to(follower, {
        x: mouseX,
        y: mouseY,
        duration: 0.6,
        ease: "power3.out",
      });
    };

    const onMouseHover = () => {
      gsap.to(follower, {
        scale: 2.5,
        backgroundColor: "rgba(196, 166, 107, 0.2)",
        borderColor: "transparent",
        duration: 0.3,
      });
      gsap.to(cursor, { opacity: 0, duration: 0.2 });
    };

    const onMouseLeaveHover = () => {
      gsap.to(follower, {
        scale: 1,
        backgroundColor: "transparent",
        borderColor: "rgba(100, 27, 46, 0.5)",
        duration: 0.3,
      });
      gsap.to(cursor, { opacity: 1, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMouseMove);

    // Add hover effects to clickable elements
    const interactiveElements = document.querySelectorAll("a, button, input, textarea, [data-cursor-interactive]");
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", onMouseHover);
      el.addEventListener("mouseleave", onMouseLeaveHover);
    });

    // Mutation observer to catch dynamically added interactive elements
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length) {
          const newInteractive = document.querySelectorAll("a, button, input, textarea, [data-cursor-interactive]");
          newInteractive.forEach((el) => {
            // Remove first to avoid duplicates
            el.removeEventListener("mouseenter", onMouseHover);
            el.removeEventListener("mouseleave", onMouseLeaveHover);
            el.addEventListener("mouseenter", onMouseHover);
            el.addEventListener("mouseleave", onMouseLeaveHover);
          });
        }
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseHover);
        el.removeEventListener("mouseleave", onMouseLeaveHover);
      });
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 dark:bg-ivory mix-blend-difference hidden md:block"
      />
      <div 
        ref={followerRef} 
        className="fixed top-0 left-0 w-8 h-8 border border-primary/50 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 dark:border-ivory/50 transition-colors hidden md:block"
      />
    </>
  );
}
