/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Heart, Star, Sparkles, Music, ArrowDown } from 'lucide-react';
import confetti from 'canvas-confetti';

const phrases = [
  "Сан мани ҳаётимнинг мазмунисан.",
  "Кўзларингда бутун дунёни кўраман.",
  "Юрагим фақат сани исмини етади.",
  "Санинг табассуминг — менинг энг катта бахтим.",
  "Ҳар бир куним сен билан янада гўзал.",
  "Сан мани орзуимдиги ягона маликасан.",
  "Сан билан ўтган ҳар бир сония қадрли.",
  "Доим ёнимда бўл, мани фариштам.",
  "Сан менинг қуёшимсан, қалбимни иситувчи.",
  "Севгим санга бўлган чексиз уммон кабидир.",
  "Сен дунёдаги энг меҳрибон инсонсан.",
  "Ҳаётимни сансиз тасаввур қилолмайман.",
  "Сан мани энг ширин ва гўзал тушимсан.",
  "Қалбимнинг энг тўрида фақат сан яшайсан.",
  "Сан билан бахт нималигини англадим.",
  "Сан мани тақдиримдаги энг гўзал совғасан.",
  "Ҳар бир нафасимда сани соғинаман.",
  "Сан мани борлиғим, мани дунёимсан.",
  "Санга бўлган муҳаббатим ҳеч қачон сўнмайди.",
  "Сан мани ягонам, Азизамсан."
];

const FloatingElement = ({ children, delay = 0, duration = 5 }: { children: React.ReactNode; delay?: number; duration?: number }) => (
  <motion.div
    animate={{
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isEntered, setIsEntered] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleEnter = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff69b4', '#ff1493', '#ffc0cb']
    });
    setIsEntered(true);
    setTimeout(() => setShowContent(true), 800);
  };

  return (
    <div className="min-h-screen bg-romantic-gradient selection:bg-pink-200 selection:text-pink-600">
      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: 0.2,
            }}
          >
            <FloatingElement delay={Math.random() * 5} duration={3 + Math.random() * 4}>
              {i % 2 === 0 ? (
                <Heart size={16 + Math.random() * 24} className="text-pink-300 fill-pink-300" />
              ) : (
                <Star size={12 + Math.random() * 16} className="text-yellow-200 fill-yellow-200" />
              )}
            </FloatingElement>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!isEntered ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5, filter: 'blur(10px)' }}
            className="fixed inset-0 flex items-center justify-center z-50 bg-[#fff5f5]"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleEnter}
              className="relative cursor-pointer group"
            >
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  filter: ['drop-shadow(0 0 10px rgba(255,105,180,0.5))', 'drop-shadow(0 0 20px rgba(255,105,180,0.8))', 'drop-shadow(0 0 10px rgba(255,105,180,0.5))']
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart size={180} className="text-pink-500 fill-pink-500" />
              </motion.div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-romantic text-4xl text-white font-bold tracking-wider drop-shadow-md">
                  Азизага
                </span>
              </div>

              {/* Sparkles around the heart */}
              <div className="absolute -inset-8 pointer-events-none">
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0],
                      x: [0, (Math.random() - 0.5) * 100],
                      y: [0, (Math.random() - 0.5) * 100],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                    className="absolute top-1/2 left-1/2"
                  >
                    <Sparkles className="text-yellow-400" size={20} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-20 font-serif italic text-pink-400"
            >
              Юракни босинг...
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10"
          >
            {/* Hero Section */}
            <section className="h-screen flex flex-col items-center justify-center text-center px-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 12, stiffness: 100 }}
                className="mb-8"
              >
                <Heart size={80} className="text-pink-500 fill-pink-500 mx-auto mb-4" />
                <h1 className="font-romantic text-6xl md:text-8xl text-pink-600 mb-4">
                  Сен менинг бахтимсан
                </h1>
                <p className="font-serif text-xl md:text-2xl text-pink-400 italic max-w-2xl mx-auto">
                  "Севги — бу икки қалбнинг бир хил уришидир..."
                </p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mt-12 text-pink-300"
              >
                <ArrowDown size={32} />
              </motion.div>
            </section>

            {/* Phrases Section */}
            <div className="max-w-4xl mx-auto px-6 pb-32 space-y-24">
              {phrases.map((phrase, index) => (
                <PhraseCard key={index} phrase={phrase} index={index} />
              ))}
            </div>

            {/* Footer */}
            <footer className="py-20 text-center bg-white/30 backdrop-blur-sm border-t border-pink-100">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-block"
              >
                <Heart size={40} className="text-pink-500 fill-pink-500 mx-auto mb-4" />
                <p className="font-romantic text-3xl text-pink-600">
                  Доим сени севаман
                </p>
                <p className="font-sans text-sm text-pink-400 mt-2 tracking-widest uppercase">
                  Фақат сен учун
                </p>
              </motion.div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface PhraseCardProps {
  phrase: string;
  index: number;
  key?: React.Key;
}

function PhraseCard({ phrase, index }: PhraseCardProps) {
  const cardRef = useRef(null);
  const animationTypes = [
    { initial: { opacity: 0, x: -50 }, whileInView: { opacity: 1, x: 0 } },
    { initial: { opacity: 0, y: 50, scale: 0.9 }, whileInView: { opacity: 1, y: 0, scale: 1 } },
    { initial: { opacity: 0, x: 50 }, whileInView: { opacity: 1, x: 0 } },
    { initial: { opacity: 0, scale: 0.8, rotate: -5 }, whileInView: { opacity: 1, scale: 1, rotate: 0 } },
  ];

  const anim = animationTypes[index % animationTypes.length];

  return (
    <motion.div
      ref={cardRef}
      initial={anim.initial}
      whileInView={anim.whileInView}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="group"
    >
      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        className="bg-white/60 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/40 shadow-xl shadow-pink-100/50 relative overflow-hidden"
      >
        {/* Decorative elements inside card */}
        <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-30 transition-opacity">
          <Heart size={40} className="text-pink-500" />
        </div>
        <div className="absolute bottom-4 left-4 opacity-5 group-hover:opacity-20 transition-opacity">
          <Star size={30} className="text-yellow-400" />
        </div>

        <div className="flex items-start gap-6">
          <div className="hidden md:flex flex-col items-center">
            <span className="text-pink-200 font-serif text-4xl italic">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="w-px h-12 bg-pink-100 mt-2" />
          </div>
          
          <p className="font-serif text-2xl md:text-4xl text-[#5d4037] leading-relaxed italic">
            {phrase}
          </p>
        </div>

        {/* Interactive glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-200/0 via-pink-200/10 to-pink-200/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />
      </motion.div>
    </motion.div>
  );
}
