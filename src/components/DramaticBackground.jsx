import { motion } from "framer-motion";

export default function DramaticBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="dramatic-bg absolute inset-0" aria-hidden />
      <motion.div
        className="absolute -left-1/4 top-1/4 h-[min(80vw,520px)] w-[min(80vw,520px)] rounded-full bg-[radial-gradient(circle,rgba(255,0,110,0.35)_0%,transparent_65%)] blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 30, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-1/4 bottom-0 h-[min(90vw,560px)] w-[min(90vw,560px)] rounded-full bg-[radial-gradient(circle,rgba(131,56,236,0.4)_0%,transparent_65%)] blur-3xl"
        animate={{ x: [0, -35, 0], y: [0, -25, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-1/3 top-1/2 h-[min(60vw,400px)] w-[min(60vw,400px)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(204,255,0,0.12)_0%,transparent_70%)] blur-3xl"
        animate={{ opacity: [0.4, 0.75, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="film-grain absolute inset-0 opacity-[0.07]" aria-hidden />
    </div>
  );
}
