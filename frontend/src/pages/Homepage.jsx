import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Homepage.css";

// Example placeholder assets (replace with your videos/images)
const media = [
  "/media/pic1.jpg"
  // "/media/car2.jpg",
  // "/media/car3.mp4",
  // "/media/car4.jpg",
];

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [blurActive, setBlurActive] = useState(false);
  const navigate = useNavigate();
  
  // Random loop effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % media.length);
    }, 8000); // switch every 8s
    return () => clearInterval(interval);
  }, []);

  // Activate blur a few seconds after media starts
  useEffect(() => {
    setBlurActive(false); // reset on media change
    const timer = setTimeout(() => setBlurActive(true), 4000); // fade in after 4s
    return () => clearTimeout(timer);
  }, [currentIndex]);

  const currentMedia = media[currentIndex];

  return (
    <div className="relative w-full text-white overflow-x-hidden">

      {/* HERO SECTION */}
      <div className="relative w-full h-screen">
        {/* Background media */}
        {currentMedia.endsWith(".mp4") ? (
          <video
            src={currentMedia}
            autoPlay
            loop
            muted
            className="absolute top-0 left-0 w-full h-full object-cover"
          />
        ) : (
          <img
            src={currentMedia}
            alt="background"
            className="absolute top-0 left-0 w-full h-full object-cover"
          />
        )}

        {/* Blur/frost overlay */}
        <div className={`blur-overlay ${blurActive ? "active" : ""}`} />

        {/* Hero content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-lg"
          >
            Auto Odyssey
          </motion.h1>
          <p className="mt-4 text-lg md:text-2xl text-gray-300">
            Spot • Share • Compete
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex gap-4">
            <motion.button
              onClick={() => navigate("/post-car")}
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(0,255,255,0.6)" }}
              transition={{ type: "spring", stiffness: 300 }}
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-2xl text-lg font-semibold shadow-lg"
            >
              Spot Now
            </motion.button>

            <motion.button
              onClick={() => navigate("/feed")}
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(128,0,255,0.6)" }}
              transition={{ type: "spring", stiffness: 300 }}
              className="px-6 py-3 bg-purple-500 hover:bg-purple-600 rounded-2xl text-lg font-semibold shadow-lg"
            >
              Explore Feed
            </motion.button>
          </div>
        </div>
      </div>

      {/* TEASERS SECTION */}
      <div className="relative w-full bg-gradient-to-b from-blue-900/80 via-purple-900/70 to-black/80 py-20">
        <div className="max-w-5xl mx-auto space-y-12 px-4">

          {/* Leaderboard Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="bg-gradient-to-r from-blue-700/70 via-purple-700/60 to-blue-800/60 rounded-2xl shadow-2xl border border-blue-400/40 p-8 text-center"
          >
            <h2 className="text-3xl font-bold mb-4 text-blue-300 drop-shadow-lg">
              🏆 Leaderboard
            </h2>
            <p className="text-lg font-semibold text-gray-200">🚧 Coming Soon</p>
          </motion.div>

          {/* Community Events Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="bg-gradient-to-r from-purple-700/70 via-blue-700/60 to-purple-800/60 rounded-2xl shadow-2xl border border-purple-400/40 p-8 text-center"
          >
            <h2 className="text-3xl font-bold mb-4 text-purple-300 drop-shadow-lg">
              🎉 Community Events
            </h2>
            <p className="text-lg font-semibold text-gray-200">🚧 Coming Soon</p>
          </motion.div>

        </div>
      </div>

    </div>
  );
}