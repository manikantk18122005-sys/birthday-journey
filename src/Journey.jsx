import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Final from "./Final";
import TypingText from "./TypingText";

export default function Journey() {
  const [step, setStep] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 800);
  }, []);


const screens = [
  {
    image: "/placeholder1.jpeg",
    text: "TEXT_1",
    button: "Tell me more...",
    bg: "from-pink-900 via-black to-purple-900"
  },
  {
    image: "/placeholder2.jpeg",
    text: "TEXT_2",
    button: "Continue...",
    bg: "from-blue-900 via-black to-indigo-900"
  },
  {
    image: "/placeholder3.jpeg",
    text: "TEXT_3",
    button: "Next memory...",
    bg: "from-rose-900 via-black to-pink-900"
  },
  {
    image: "/placeholder4.jpeg",
    text: "TEXT_4",
    button: "Keep going...",
    bg: "from-purple-900 via-black to-fuchsia-900"
  },
  {
    image: "/placeholder5.jpeg",
    text: "TEXT_5",
    button: "One last thing...",
    bg: "from-black via-gray-900 to-black"
  }
];

  if (step >= screens.length) {
  return <Final />;
}


  return (
    <div
  className={`min-h-screen flex items-center justify-center bg-gradient-to-br ${screens[step].bg} transition-all duration-1000`}
>


      {/* Moving Gradient Background */}
      <motion.div
        animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 opacity-20 bg-gradient-to-r from-pink-600 via-purple-700 to-black bg-[length:200%_200%]"
      />

      {/* Floating Orbs */}
      <motion.div
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute w-96 h-96 bg-pink-600 opacity-20 rounded-full blur-3xl top-[-150px] left-[-100px]"
      />

      <motion.div
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute w-96 h-96 bg-purple-600 opacity-20 rounded-full blur-3xl bottom-[-150px] right-[-100px]"
      />

      <AnimatePresence mode="wait">
        {loaded && (
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            transition={{ duration: 1 }}
            className="text-center z-10"
          >
            {/* Main Glow Box (Will Become Photo Later) */}
            <div className="flex flex-col items-center space-y-8">

 <div className="flex flex-col items-center space-y-10 max-w-xl px-6">

  {/* Image */}
  <motion.img
    key={screens[step].image}
    src={screens[step].image}
    alt="memory"
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8 }}
    className="w-80 h-80 object-cover rounded-3xl shadow-[0_0_120px_rgba(236,72,153,0.7)]"
  />

  {/* Text Area */}
 <TypingText text={screens[step].text} />


</div>

</div>


            {/* Premium Continue Button */}
            <motion.button
  onClick={() => setStep(step + 1)}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="
    px-12 py-4 
    rounded-full 
    bg-gradient-to-r from-pink-500 to-purple-600 
    text-white font-semibold tracking-wide
    transition-all duration-300 ease-in-out
    shadow-[0_0_30px_rgba(236,72,153,0.6)]
    hover:shadow-[0_0_60px_rgba(168,85,247,0.9)]
  "
>
 {screens[step].button}
</motion.button>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
