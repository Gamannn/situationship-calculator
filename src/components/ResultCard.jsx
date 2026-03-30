import { motion } from "framer-motion";
import DramaticBackground from "./DramaticBackground";

function BarRow({ label, value, delay, gradient }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className="mb-2 flex justify-between text-sm font-medium text-white/85">
        <span>{label}</span>
        <span className="tabular-nums text-[#ccff00]">{value}%</span>
      </div>
      <div className="h-4 w-full overflow-hidden rounded-full bg-black/40 ring-1 ring-white/10">
        <motion.div
          className={`h-full rounded-full ${gradient}`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ delay: delay + 0.1, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  );
}

export default function ResultCard({ results, restart }) {
  const rows = [
    {
      label: "They like you",
      value: results.likeScore,
      gradient: "bg-gradient-to-r from-[#ff006e] to-[#ff4d9d]",
    },
    {
      label: "Backup option energy",
      value: results.backupScore,
      gradient: "bg-gradient-to-r from-[#8338ec] to-[#5a189a]",
    },
    {
      label: "Therapy soon",
      value: results.therapyScore,
      gradient: "bg-gradient-to-r from-[#ffd93d] to-[#ff006e]",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden px-4 py-10 sm:px-6 sm:py-14">
      <DramaticBackground />

      <div className="relative z-10 mx-auto max-w-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          className="card-glass spotlight-ring relative overflow-hidden p-6 sm:p-10"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,217,61,0.12),transparent_50%)]" />

          <div className="relative">
            <p className="text-center font-display text-[0.65rem] uppercase tracking-[0.45em] text-[#ffd93d]">
              The verdict
            </p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-3 text-center font-display text-3xl leading-none text-white sm:text-4xl"
            >
              <span className="text-gradient-drama">Situationship</span>
              <br />
              <span className="text-white/90">Oscars</span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mx-auto my-6 h-px max-w-[12rem] origin-center bg-gradient-to-r from-transparent via-[#ff006e] to-transparent"
            />

            <div className="space-y-6">
              {rows.map((row, i) => (
                <BarRow
                  key={row.label}
                  label={row.label}
                  value={row.value}
                  delay={0.2 + i * 0.12}
                  gradient={row.gradient}
                />
              ))}
            </div>

            <motion.blockquote
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
              className="mt-8 border-l-4 border-[#ccff00] pl-4 text-left text-lg font-medium italic leading-relaxed text-white/90"
            >
              “{results.message}”
            </motion.blockquote>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-6 text-center text-sm text-white/50"
            >
              You rank in the top{" "}
              <span className="font-bold text-[#ff006e]">{results.percentile}%</span> of
              emotional delusion.{" "}
              <span className="text-white/40">( statistically questionable, cinematically perfect )</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={restart}
                className="btn-primary w-full sm:w-auto"
              >
                Sequel? Try again
              </motion.button>
            </motion.div>

            <p className="mt-8 text-center text-[0.65rem] uppercase tracking-widest text-white/35">
              Screenshot for Instagram — tag responsibly
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
