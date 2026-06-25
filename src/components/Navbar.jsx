import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const links = ["Home", "About", "Services", "Projects", "Contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 pt-5"
    >
      <div className="max-w-7xl mx-auto">

        {/* Navbar */}
        <div
          className="
            flex
            items-center
            justify-between

            rounded-full

            border
            border-white/10

            bg-white/5

            backdrop-blur-2xl

            px-6
            md:px-8

            py-4

            shadow-[0_8px_35px_rgba(0,0,0,0.35)]
          "
        >
          {/* ================= Logo ================= */}

          <motion.div
            whileHover={{
              rotate: -3,
              scale: 1.03,
            }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <img
              src="/logo.png"
              alt="Kaden Koppers"
              className="w-11 h-11 object-contain"
            />

            <div>
              <h2 className="font-clash text-lg md:text-xl font-bold tracking-wide">
                KADEN
              </h2>

              <p className="text-[10px] md:text-xs uppercase tracking-[4px] text-pink-300">
                KOPPERS
              </p>
            </div>
          </motion.div>

          {/* ================= Desktop Links ================= */}

          <nav className="hidden lg:flex items-center gap-10">
            {links.map((item, index) => (
              <motion.a
                key={item}
                href="#"
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                className="
                  relative
                  text-white/80
                  hover:text-pink-300
                  transition-all
                  duration-300
                  font-medium
                  group
                "
              >
                {item}

                <span
                  className="
                    absolute
                    left-0
                    -bottom-2
                    h-[2px]
                    w-0
                    bg-pink-400
                    transition-all
                    duration-300
                    group-hover:w-full
                  "
                />
              </motion.a>
            ))}
          </nav>

          {/* ================= Mobile Menu Button ================= */}

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white"
          >
            <motion.div
              animate={{
                rotate: isOpen ? 180 : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? (
                <XMarkIcon className="w-8 h-8" />
              ) : (
                <Bars3Icon className="w-8 h-8" />
              )}
            </motion.div>
          </motion.button>
        </div>

        {/* ================= Mobile Dropdown ================= */}

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{
                opacity: 0,
                y: -25,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 12,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -20,
                scale: 0.98,
              }}
              transition={{
                duration: 0.3,
              }}
              className="
                lg:hidden

                overflow-hidden

                rounded-3xl

                border
                border-white/10

                bg-white/5

                backdrop-blur-2xl

                shadow-[0_8px_35px_rgba(0,0,0,0.35)]
              "
            >
              {links.map((item) => (
                <a
                  key={item}
                  href="#"
                  onClick={() => setIsOpen(false)}
                  className="
                    block

                    px-8
                    py-5

                    text-white/80

                    hover:text-pink-300

                    hover:bg-white/5

                    transition-all

                    duration-300
                  "
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;