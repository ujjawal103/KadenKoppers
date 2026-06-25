import { motion } from "framer-motion";
import clients from "./clientData";

const Clients = () => {
  return (
    <section className="relative overflow-hidden py-24 bg-[#07070A]">

      <div className="max-w-7xl mx-auto px-6 text-center">

        <p className="font-script text-5xl text-pink-400">
          Our Clients
        </p>

        <h2 className="mt-3 font-clash text-5xl font-bold">
          Trusted By
          <span className="text-pink-500"> Industry Leaders</span>
        </h2>

      </div>

      {/* Row 1 */}

      <div className="mt-20 overflow-hidden">

        <motion.div
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear",
          }}
          className="flex w-max gap-12"
        >
          {[...clients, ...clients, ...clients, ...clients].map((logo, i) => (
            <div
              key={i}
              className="
                h-28
                w-36

                rounded-3xl

                border

                border-white/10

                bg-white/5

                backdrop-blur-xl

                flex

                items-center

                justify-center

                hover:border-pink-400

                duration-300
              "
            >
              <img
                src={logo}
                className="
                  h-16

                  object-contain

                  grayscale

                  hover:grayscale-0

                  duration-500
                "
              />
            </div>
          ))}
        </motion.div>

      </div>

      {/* Row 2 */}

      <div className="mt-10 overflow-hidden">

        <motion.div
          animate={{
            x: ["-50%", "0%"],
          }}
          transition={{
            repeat: Infinity,
            duration: 30,
            ease: "linear",
          }}
          className="flex w-max gap-12"
        >
          {[...clients, ...clients, ...clients, ...clients].reverse().map((logo, i) => (
            <div
              key={i}
              className="
                h-28
                w-36
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                flex
                items-center
                justify-center
                hover:border-pink-400
                duration-300
              "
            >
              <img
                src={logo}
                className="
                  h-16
                  object-contain
                  grayscale
                  hover:grayscale-0
                  duration-600
                "
              />
            </div>
          ))}
        </motion.div>

      </div>

    </section>
  );
};

export default Clients;