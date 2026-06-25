import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const HeroContent = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -70 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-xl"
    >
      {/* Script */}

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .2 }}
        className="font-script text-3xl md:text-5xl text-pink-400"
      >
        Luxury
      </motion.p>

      {/* Heading */}

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .35 }}
        className="
            mt-2

            font-clash

            font-bold

            uppercase

            leading-[0.9]

            text-5xl

            md:text-6xl

            lg:text-7xl
        "
      >
        BUILDING
      </motion.h1>

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .5 }}
        className="
            font-clash

            font-bold

            uppercase

            leading-[0.9]

            text-5xl

            md:text-6xl

            lg:text-7xl
        "
      >
        <span className="text-pink-500">
          THE FUTURE
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .7 }}
        className="
            mt-5

            font-general

            text-lg

            text-white/70
        "
      >
        of Architecture
      </motion.p>

      {/* Paragraph */}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .9 }}
        className="
            mt-6

            max-w-md

            text-white/60

            leading-7
        "
      >
        We design premium architecture and interiors that blend
        innovation, craftsmanship and timeless elegance.
      </motion.p>

      {/* Buttons */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="mt-8 flex flex-wrap gap-4"
      >
        <button
          className="
            group

            flex

            items-center

            gap-3

            rounded-full

            bg-gradient-to-r

            from-pink-500

            to-pink-400

            px-6

            py-3

            font-semibold

            hover:scale-105

            duration-300

            hover:shadow-[0_0_40px_rgba(236,72,153,.4)]
          "
        >
          Explore

          <ArrowRight
            className="
                duration-300

                group-hover:translate-x-1
            "
          />
        </button>

        <button
          className="
            flex

            items-center

            gap-3

            rounded-full

            border

            border-white/10

            bg-white/5

            backdrop-blur-xl

            px-6

            py-3

            hover:border-pink-400

            duration-300
          "
        >
          <Play
            size={17}
            className="fill-white"
          />

          Watch
        </button>
      </motion.div>

      {/* Scroll */}

      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="mt-10 flex items-center gap-3"
      >
        <div
          className="
            flex

            h-12

            w-7

            justify-center

            rounded-full

            border

            border-pink-400
          "
        >
          <div
            className="
                mt-2

                h-2

                w-2

                rounded-full

                bg-pink-400
            "
          />
        </div>

        <span
          className="
            text-xs

            tracking-[4px]

            uppercase

            text-white/40
        "
        >
          Scroll
        </span>
      </motion.div>
    </motion.div>
  );
};

export default HeroContent;