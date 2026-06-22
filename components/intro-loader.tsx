"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plane } from "lucide-react";

/**
 * One-time airplane intro shown on first load of the session.
 * A plane taxis across a dotted flight path, then the whole sky
 * panel lifts up to reveal the page underneath.
 */
export function IntroLoader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Only the first visit in a browser session sees the intro.
    const seen = sessionStorage.getItem("ts-intro");
    if (!seen) {
      setShow(true);
      document.body.style.overflow = "hidden";
      const t = setTimeout(() => {
        setShow(false);
        sessionStorage.setItem("ts-intro", "1");
        document.body.style.overflow = "";
      }, 2600);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-sky-400 via-sky-500 to-primary"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* drifting clouds */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/30 blur-xl"
              style={{
                width: 220 - i * 40,
                height: 90 - i * 15,
                top: `${20 + i * 22}%`,
              }}
              initial={{ x: "-30vw" }}
              animate={{ x: "120vw" }}
              transition={{ duration: 3 + i, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
            />
          ))}

          {/* flight path (decorative dotted curve) */}
          <div className="relative w-[80vw] max-w-xl h-24">
            <svg viewBox="0 0 400 80" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
              <motion.path
                d="M10 64 Q 200 -4 390 44"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="6 8"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
              />
            </svg>

            {/* the plane flies left→right with a gentle arc (keyframes = browser-safe) */}
            <motion.div
              className="absolute left-0 text-white drop-shadow-lg"
              style={{ top: "50%" }}
              initial={{ x: "-12%", y: 20, rotate: -8, opacity: 0 }}
              animate={{
                x: ["-12%", "40vw", "78vw"],
                y: [24, -28, 4],
                rotate: [-8, 0, 10],
                opacity: [0, 1, 1],
              }}
              transition={{ duration: 1.9, ease: "easeInOut", times: [0, 0.5, 1] }}
            >
              <Plane className="h-9 w-9 rotate-45" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-center text-white"
          >
            <p className="text-3xl font-bold tracking-tight">TravelSync</p>
            <p className="text-white/80 text-sm mt-1">Preparing your journey…</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
