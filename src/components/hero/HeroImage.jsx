import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import heroData from "./heroData";

const HeroImage = () => {
  const [current, setCurrent] = useState(0);

  // Auto Play
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroData.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % heroData.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? heroData.length - 1 : prev - 1
    );
  };

  const project = heroData[current];

  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      className="relative hidden lg:flex justify-center items-center"
    >
      {/* Glow - Expanded to match wider width */}
      <div className="absolute w-[640px] h-[480px] rounded-full bg-pink-500/20 blur-[150px]" />

      {/* Floating Container - Increased width to w-[640px] */}
      <motion.div
        animate={{
          y: [-10, 10, -10],
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
          ease: "easeInOut",
        }}
        className="relative w-[640px]"
      >
        {/* Main Card Container */}
        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,.45)]">
          <AnimatePresence mode="wait">
            <motion.img
              key={project.id}
              src={project.image}
              alt={project.title}
              // Simplified transition: Pure opacity fade without scaling
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              // Reduced height to h-[480px]
              className="h-[480px] w-full object-cover"
            />
          </AnimatePresence>

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

          {/* Bottom Glass Card */}
          <div className="absolute bottom-0 left-0 w-full p-6">
            <div className="rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/10 p-5">
              <p className="text-xs uppercase tracking-[4px] text-pink-300">
                Featured Project
              </p>

              <h2 className="font-clash text-3xl mt-2">
                {project.title}
              </h2>

              <div className="flex items-center gap-2 text-white/70 mt-2">
                <MapPin size={15} />
                {project.location}
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="rounded-full bg-pink-500/20 px-4 py-2 text-sm text-pink-300">
                  {project.category}
                </span>

                <button className="group flex items-center gap-2 text-pink-300">
                  Explore
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 -left-8 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-pink-500 transition"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={nextSlide}
          className="absolute top-1/2 -right-8 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-pink-500 transition"
        >
          <ChevronRight />
        </button>

        {/* Bottom Thumbnails */}
        <div className="mt-6 flex gap-4 justify-center">
          {heroData.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setCurrent(index)}
              className={`relative overflow-hidden rounded-2xl transition-all duration-300
                ${
                  current === index
                    ? "ring-2 ring-pink-400 scale-105"
                    : "opacity-60 hover:opacity-100"
                }`}
            >
              <img
                src={item.image}
                alt=""
                className="w-24 h-16 object-cover"
              />
            </button>
          ))}
        </div>

        {/* Counter */}
        <div className="absolute -top-6 right-4 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 px-5 py-2">
          <span className="font-clash text-lg">
            {String(current + 1).padStart(2, "0")}
            <span className="text-white/40">
              {" "}
              / {String(heroData.length).padStart(2, "0")}
            </span>
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HeroImage;