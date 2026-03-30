import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DramaticBackground from "./DramaticBackground";

const LINES = [
  "Analyzing emotional damage…",
  "Checking reply-time astrology…",
  "Background score: intense violins…",
  "Calculating attachment imbalance…",
  "Interval. Popcorn optional.",
];

export default function LoadingScreen({ onFinish }) {
  const [line, setLine] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLine((n) => (n + 1) % LINES.length);
    }, 520);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2800);
    return () => clearTimeout(timer);
    // Mount-once screen: avoid resetting timer when parent re-renders.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <DramaticBackground />
      <div className="relative z-10 flex max-w-md flex-col items-center text-center">
        <motion.div
          className="mb-10 relative h-36 w-36"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#ffd93d]/40" />
          <div className="absolute inset-2 rounded-full border border-[#ff006e]/50" />
          <motion.div
            className="absolute inset-6 rounded-full bg-gradient-to-br from-[#ff006e]/40 to-[#8338ec]/50 blur-sm"
            animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          <span className="absolute inset-0 flex items-center justify-center font-display text-2xl text-[#ccff00]">
            ✦
          </span>
        </motion.div>

        <p className="font-display text-xs uppercase tracking-[0.4em] text-[#ffd93d]">
          Climax loading
        </p>

        <AnimatePresence mode="wait">
          <motion.h2
            key={line}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mt-4 min-h-[3.5rem] text-lg font-semibold text-white sm:text-xl"
          >
            {LINES[line]}
          </motion.h2>
        </AnimatePresence>

        <div className="mt-8 h-1 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#ff006e] via-[#8338ec] to-[#ccff00]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.75, ease: "easeInOut" }}
          />
        </div>
        <p className="mt-4 text-sm italic text-white/45">Kahani mein twist…</p>
      </div>
    </div>
  );
}
