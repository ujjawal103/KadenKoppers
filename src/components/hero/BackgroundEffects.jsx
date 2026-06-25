import { motion } from "framer-motion";

const BackgroundEffects = () => {
  return (
    <>
      {/* Background */}
      <div className="absolute inset-0 bg-[#07070A]" />

      {/* Grid Pattern */}
      <div
        className="
        absolute
        inset-0
        opacity-[0.06]
        [background-size:60px_60px]
        [background-image:
        linear-gradient(to_right,#ffffff_1px,transparent_1px),
        linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
      "
      />

      {/* Left Pink Glow */}

      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -20, 30, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute

          -left-32
          top-32

          h-[450px]
          w-[450px]

          rounded-full

          bg-pink-500/25

          blur-[140px]
        "
      />

      {/* Right Glow */}

      <motion.div
        animate={{
          x: [0, -50, 20, 0],
          y: [0, 30, -20, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute

          right-0
          top-20

          h-[500px]
          w-[500px]

          rounded-full

          bg-fuchsia-500/20

          blur-[150px]
        "
      />

      {/* Bottom Glow */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="
          absolute

          bottom-0
          left-1/2

          -translate-x-1/2

          h-[350px]
          w-[700px]

          rounded-full

          bg-pink-400/15

          blur-[160px]
        "
      />

      {/* Small Floating Lights */}

      {[...Array(15)].map((_, i) => (
        <motion.span
          key={i}
          animate={{
            y: [0, -25, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
          }}
          className="absolute rounded-full bg-pink-300"
          style={{
            width: 3,
            height: 3,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Noise Texture */}

      <div
        className="
        absolute
        inset-0

        opacity-[0.02]

        mix-blend-overlay

        bg-[url('https://grainy-gradients.vercel.app/noise.svg')]
      "
      />
    </>
  );
};

export default BackgroundEffects;