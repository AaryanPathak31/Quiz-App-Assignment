"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { clsx } from "clsx";
import Image from "next/image"; // Import Image component

// Import the GIF from the assets folder relative to src/app/page.tsx
import catGif from "../../assets/cat.gif"; 

// --- Types ---
type Question = {
  id: number;
  text: string;
  options: string[];
  correctAnswers: string[];
};

// --- Data ---
const questions: Question[] = [
  {
    id: 1,
    text: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    correctAnswers: ["Meow-Meow"],
  },
  {
    id: 2,
    text: "What would you probably find in your fridge?",
    options: ["Shoes", "Ice Cream", "Books"],
    correctAnswers: ["Ice Cream"],
  },
  {
    id: 3,
    text: "What color are bananas?",
    options: ["Blue", "Yellow", "Red"],
    correctAnswers: ["Yellow"],
  },
  {
    id: 4,
    text: "How many stars are in the sky?",
    options: ["Two", "Infinite", "One Hundred"],
    correctAnswers: ["Infinite"],
  },
];

// --- Components ---

// Scrolling Score Animation
const Counter = ({ value }: { value: number }) => {
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 20 });
  const display = useTransform(spring, (current) => Math.round(current));

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span>{display}</motion.span>;
};

// Sticker only shows if show=true
const LuckSticker = ({ show }: { show: boolean }) => {
  if (!show) return null;

  return (
    <div className="absolute left-[2%] bottom-[10%] lg:left-[10%] lg:bottom-[15%] z-30 hidden md:block">
      {/* Speech Bubble */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0 }}
        className="bg-white border-2 border-brand-dark rounded-xl p-3 shadow-sticker transform -rotate-12 mb-2 relative w-fit"
      >
        <span className="font-handwriting font-bold text-brand-dark text-lg whitespace-nowrap">Best of Luck!</span>
        <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-b-2 border-r-2 border-brand-dark transform rotate-45"></div>
      </motion.div>
      
      {/* Cat GIF Container */}
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="ml-8 mt-2"
      >
        {/* REPLACED SVG WITH GIF IMAGE */}
        <Image 
          src={catGif} 
          alt="Good Luck Cat" 
          width={100} 
          height={100} 
          className="object-contain"
          unoptimized // Keeps GIF animation smooth
        />
      </motion.div>
    </div>
  );
};

export default function QuizApp() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [isFinished, setIsFinished] = useState(false);
  const [direction, setDirection] = useState(0);

  const currentQuestion = questions[currentIndex];

  const handleOptionSelect = (option: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: option,
    }));
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswers[0]) {
        score++;
      }
    });
    return Math.round((score / questions.length) * 100);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const resetQuiz = () => {
    setIsFinished(false);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setDirection(0);
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 50 : -50, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -50 : 50, opacity: 0 }),
  };

  const isSelected = (option: string) => selectedAnswers[currentQuestion.id] === option;
  const hasSelection = !!selectedAnswers[currentQuestion.id];
  const isLastQuestion = currentIndex === questions.length - 1;

  // --- RESULT SCREEN ---
  if (isFinished) {
    const finalScore = calculateScore();
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-main-gradient p-4 font-sans relative overflow-hidden">
        {/* Zoom Out Animation: scale goes from 1.2 -> 1 */}
        <motion.div 
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative w-full max-w-[920px]"
        >
           {/* Glass border wrapper */}
           <div className="bg-white/30 p-3 rounded-[50px] backdrop-blur-sm">
            <div className="bg-white rounded-[40px] shadow-card border border-white p-12 flex flex-col items-center justify-center min-h-[500px]">
              
              <div className="bg-white border border-slate-200 px-8 py-2 rounded-lg shadow-sm mb-10">
                <span className="text-sm font-bold text-brand-dark tracking-wide uppercase">Keep Learning!</span>
              </div>
              
              <h2 className="font-serif text-5xl md:text-[60px] text-brand-dark italic font-medium mb-6 text-center leading-tight">
                Your Final score is
              </h2>

              <div className="flex items-baseline justify-center mb-16">
                <span className="font-serif text-[120px] md:text-[160px] leading-none text-brand-dark font-medium">
                  {/* Score Scroll Animation */}
                  <Counter value={finalScore} />
                </span>
                <span className="font-serif text-6xl text-brand-blue ml-2">%</span>
              </div>

              <button
                onClick={resetQuiz}
                className="px-10 py-3 bg-brand-blue text-white rounded-lg font-bold text-lg hover:opacity-90 transition-all shadow-md hover:-translate-y-0.5"
              >
                Start Again
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // --- QUIZ SCREEN ---
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-main-gradient p-4 md:p-8 font-sans relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-white/20 rounded-full blur-[80px]"></div>
      </div>

      <div className="relative w-full max-w-[1050px] z-10 flex flex-col items-center">
        
        {/* Glass Outer Border Wrapper */}
        <div className="w-full bg-white/40 p-3 md:p-4 rounded-[50px] backdrop-blur-sm">
          
          {/* THE CARD */}
          <div className="w-full bg-white rounded-[40px] shadow-card border border-white flex flex-col items-center relative z-20 overflow-hidden min-h-[600px] pb-8">
            
            {/* Header Section */}
            <div className="w-full pt-14 pb-4 flex flex-col items-center text-center px-4">
              <h1 className="font-serif text-5xl md:text-[68px] text-brand-dark mb-4 tracking-tight italic">
                Test Your Knowledge
              </h1>
              <div className="bg-white border border-slate-100 px-6 py-2 rounded-full shadow-sm">
                <p className="text-brand-dark text-sm font-medium tracking-wide">
                  Answer all questions to see your results
                </p>
              </div>
            </div>

            {/* Segmented Progress Bar */}
            <div className="w-full max-w-2xl px-6 my-6 flex gap-3">
              {questions.map((_, idx) => (
                <div 
                  key={idx}
                  className={clsx(
                    "h-2 flex-1 rounded-full transition-colors duration-300",
                    idx <= currentIndex ? "bg-brand-dark" : "bg-slate-200"
                  )}
                />
              ))}
            </div>

            {/* Question Content */}
            <div className="w-full px-6 md:px-32 flex-grow flex flex-col items-center justify-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3 }}
                  className="w-full max-w-3xl flex flex-col gap-6"
                >
                  {/* QUESTION BOX - Light Cyan Background */}
                  <div className="w-full bg-question-bg border border-cyan-100 rounded-lg py-10 px-8 text-center shadow-sm">
                    <h3 className="text-xl md:text-2xl font-semibold text-brand-dark">
                      {currentIndex + 1}. {currentQuestion.text}
                    </h3>
                  </div>

                  {/* OPTIONS - Bold & Darker Hover */}
                  <div className="flex flex-col gap-4">
                    {currentQuestion.options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionSelect(option)}
                        className={clsx(
                          "w-full py-5 px-6 rounded-lg text-center font-bold text-lg transition-all duration-200 border",
                          isSelected(option)
                            ? "bg-white border-brand-dark text-brand-dark ring-1 ring-brand-dark shadow-md"
                            : "bg-white border-slate-100 text-brand-dark hover:bg-hover-blue hover:border-hover-border hover:shadow-sm"
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Navigation */}
            <div className="w-full px-8 md:px-32 pt-6 flex justify-end items-center gap-4">
              {/* Back Arrow - Hide on first question */}
              {currentIndex > 0 && (
                 <button
                 onClick={handlePrev}
                 className="w-12 h-12 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-brand-dark hover:bg-slate-50 transition-colors"
               >
                 <ArrowLeft size={20} />
               </button>
              )}
             
              {/* Next Button or Submit */}
              {isLastQuestion ? (
                <button
                  onClick={handleNext}
                  disabled={!hasSelection}
                  className={clsx(
                    "px-8 py-3 rounded-lg font-bold text-brand-dark transition-all duration-200",
                    !hasSelection
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : "bg-question-bg hover:bg-hover-blue hover:shadow-md border border-hover-border"
                  )}
                >
                  Submit
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  disabled={!hasSelection}
                  className={clsx(
                    "w-12 h-12 flex items-center justify-center rounded-lg transition-all duration-200",
                    !hasSelection
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : "bg-question-bg hover:bg-hover-blue hover:shadow-md text-brand-dark border border-hover-border"
                  )}
                >
                  <ArrowRight size={20} />
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Sticker - Only shows on Question 1 */}
        <LuckSticker show={currentIndex === 0} />

      </div>
    </div>
  );
}