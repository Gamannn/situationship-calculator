import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import QuestionCard from "./components/QuestionCard";
import ResultCard from "./components/ResultCard";
import { calculateScores } from "./utils/calculateScores";
import LoadingScreen from "./components/LoadingScreen";
import DramaticBackground from "./components/DramaticBackground";
import ProgressBar from "./components/ProgressBar";

export default function App() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    responseTime: 0,
    whoTextsFirst: 50,
    cancelRate: 0,
    weWillSee: 0,
  });

  const questions = [
    {
      key: "responseTime",
      question: "How long do they take to reply?",
      options: [
        { label: "2 mins (obsessed)", value: 10 },
        { label: "30 mins (normal)", value: 30 },
        { label: "3 hours (hmm…)", value: 60 },
        { label: "8+ hours (brave of you)", value: 80 },
        { label: "Next day (therapy loading)", value: 100 },
      ],
    },
    {
      key: "whoTextsFirst",
      question: "Who texts first?",
      type: "slider",
    },
    {
      key: "cancelRate",
      question: "How often do plans get cancelled?",
      options: [
        { label: "Rarely", value: 10 },
        { label: "Sometimes", value: 40 },
        { label: "Frequently", value: 70 },
        { label: "Every time Mercury breathes", value: 100 },
      ],
    },
    {
      key: "weWillSee",
      question: "How often do they say 'We'll see'?",
      options: [
        { label: "Never", value: 0 },
        { label: "Sometimes", value: 40 },
        { label: "Every time I ask", value: 70 },
        { label: "It's their personality", value: 100 },
      ],
    },
  ];

  const handleNext = (value) => {
    const key = questions[step].key;
    setAnswers({ ...answers, [key]: value });
    setStep(step + 1);
  };

  if (step === questions.length) {
    return <LoadingScreen onFinish={() => setStep((s) => s + 1)} />;
  }

  if (step > questions.length) {
    const results = calculateScores(answers);
    return <ResultCard results={results} restart={() => setStep(0)} />;
  }

  const sceneNum = step + 1;
  const totalScenes = questions.length;

  return (
    <div className="relative min-h-screen overflow-x-hidden px-4 py-10 sm:px-6 sm:py-14">
      <DramaticBackground />

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-lg flex-col justify-center">
        <header className="mb-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-2 font-display text-[0.7rem] uppercase tracking-[0.35em] text-[#ffd93d]/90"
          >
            Interval — Emotional thriller
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="font-display text-3xl leading-tight sm:text-4xl"
          >
            <span className="text-gradient-drama gold-glow">Situationship</span>
            <br />
            <span className="text-white/95">Calculator</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="mt-3 text-sm italic text-white/55"
          >
            Tumse na ho payega? Let&apos;s find out.
          </motion.p>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 56, filter: "blur(8px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -56, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-widest text-white/45">
              <span>Scene {sceneNum}</span>
              <span className="text-[#ff006e]">of {totalScenes}</span>
            </div>
            <ProgressBar step={step} total={totalScenes} />
            <QuestionCard
              data={questions[step]}
              onNext={handleNext}
              currentValue={answers[questions[step].key]}
              index={step}
            />
          </motion.div>
        </AnimatePresence>

        <footer className="mt-10 text-center text-[0.65rem] text-white/35">
          Made for screenshots. Tag your situationship (at your own risk).
        </footer>
      </div>
    </div>
  );
}
