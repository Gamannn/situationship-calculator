import { motion } from "framer-motion";

export default function ProgressBar({ step, total }) {
  const pct = total > 0 ? (step / total) * 100 : 0;
  return (
    <div className="relative mb-8 h-3 w-full overflow-hidden rounded-full bg-white/10 ring-1 ring-white/15">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-[#FF006E] via-[#8338EC] to-[#CCFF00]"
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      />
      <motion.div
        className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        animate={{ x: ["-100%", "400%"] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
