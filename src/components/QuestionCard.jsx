import { useState } from "react";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, x: 24 },
  show: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 380, damping: 28 },
  },
};

export default function QuestionCard({ data, onNext, currentValue, index }) {
  const [sliderValue, setSliderValue] = useState(currentValue ?? 50);

  return (
    <motion.article
      layout
      className="card-glass spotlight-ring relative p-6 sm:p-9"
      initial={{ scale: 0.98 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(255,0,110,0.35)_0%,transparent_70%)] blur-2xl" />
      <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(204,255,0,0.15)_0%,transparent_70%)] blur-2xl" />

      <div className="relative">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#ccff00]">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff006e]" />
          Track {String(index + 1).padStart(2, "0")}
        </p>
        <h2 className="font-display text-xl leading-snug text-white sm:text-2xl">
          {data.question}
        </h2>

        {data.type === "slider" ? (
          <div className="mt-8 flex flex-col items-stretch">
            <div className="relative py-2">
              <input
                type="range"
                min="0"
                max="100"
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="slider-drama h-3 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-[#ff006e]"
                style={{
                  background: `linear-gradient(to right, #ff006e 0%, #8338ec ${sliderValue}%, rgba(255,255,255,0.1) ${sliderValue}%, rgba(255,255,255,0.1) 100%)`,
                }}
              />
            </div>

            <motion.p
              key={sliderValue}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-center text-lg font-bold text-[#ff006e]"
            >
              {sliderValue}% you text first
            </motion.p>

            <p className="mt-2 text-center text-sm italic text-white/50">
              {sliderValue > 70 && "Full Karan Johar energy — you’re carrying this frame."}
              {sliderValue > 40 &&
                sliderValue <= 70 &&
                "Thoda one-sided… interval mein sochna padega."}
              {sliderValue <= 40 && "Okay main character. Thoda balance hai."}
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNext(sliderValue)}
              className="btn-primary mt-8 w-full"
            >
              Aage badho →
            </motion.button>
          </div>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-col gap-3"
          >
            {data.options.map((option, i) => (
              <motion.button
                key={i}
                type="button"
                variants={item}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNext(option.value)}
                className="option-chip group flex items-center gap-3 text-left"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-xs font-bold text-[#ffd93d] transition-colors group-hover:border-[#ccff00]/50 group-hover:text-[#ccff00]">
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{option.label}</span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </div>
    </motion.article>
  );
}
