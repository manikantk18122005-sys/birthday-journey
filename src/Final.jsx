import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function Final() {
  const [showContent, setShowContent] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const audioRef = useRef(null);
    const [showCredit, setShowCredit] = useState(false);

  const finalMessage =
    "You are the most beautiful part of my life. I’m grateful for every memory, every smile, and every moment with you.";
useEffect(() => {
  const timer = setTimeout(() => {
    setShowCredit(true);
  }, 8000); // shows after message typing

  return () => clearTimeout(timer);
}, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // 🎵 Fade in music
  useEffect(() => {
    if (showContent && audioRef.current) {
      const audio = audioRef.current;
      audio.volume = 0;
      audio.play();

      let volume = 0;
      const fade = setInterval(() => {
        if (volume < 0.6) {
          volume += 0.02;
          audio.volume = volume;
        } else {
          clearInterval(fade);
        }
      }, 200);

      return () => clearInterval(fade);
    }
  }, [showContent]);

  // ✍️ Typing effect
  useEffect(() => {
    if (showContent) {
      let i = 0;
      const typing = setInterval(() => {
        if (i < finalMessage.length) {
          setDisplayedText((prev) => prev + finalMessage[i]);
          i++;
        } else {
          clearInterval(typing);
        }
      }, 35);

      return () => clearInterval(typing);
    }
  }, [showContent]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black overflow-hidden relative">

      {/* 🎵 Audio */}
      <audio ref={audioRef} src="/music.mp3" loop />

      {/* Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "-10%", opacity: 1 }}
            transition={{
              duration: 8 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            className="absolute text-pink-500 text-xl"
            style={{ left: `${Math.random() * 100}%` }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {showContent && (
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="text-center z-10 px-6"
        >
            <div className="relative inline-block">
  <div className="absolute inset-0 blur-3xl bg-pink-600 opacity-30 animate-pulse rounded-full"></div>

  <h1 className="relative text-6xl md:text-8xl font-bold text-pink-500 mb-10">
    Happy Birthday ❤️
  </h1>
</div>

          <p className="text-pink-200 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed">
            {displayedText}
          </p>
        </motion.div>
      )}
      {showCredit && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 0.6 }}
    transition={{ duration: 2 }}
    className="absolute bottom-6 text-pink-300 text-sm"
  >
    Made with ❤️ by Manikant
  </motion.div>
)}

    </div>
  );
}
