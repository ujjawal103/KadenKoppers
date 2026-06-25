import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ProductCard = ({ product, index }) => {
  const reverse = index % 2 !== 0;

  return (
    <section
      className="
        lg:sticky
        lg:top-0
        relative
        min-h-screen
        flex
        items-center
        justify-center
        px-4
        sm:px-6
        lg:px-12
        py-8
        lg:py-0
      "
    >
      <motion.div
        whileHover={{
          scale: 1.01,
        }}
        transition={{
          duration: 0.4,
        }}
        className="
          relative
          w-full
          max-w-7xl
          h-[85vh]
          lg:h-[82vh]
          rounded-[32px]
          lg:rounded-[42px]
          overflow-hidden
          border
          border-white/10
          bg-[#0D0D12]
          shadow-[0_30px_80px_rgba(0,0,0,.45)]
        "
      >
        {/* Background Image */}
        <img
          src={product.image}
          alt={product.title}
          className="
            absolute
            inset-0
            h-full
            w-full
            object-cover
            duration-700
            hover:scale-105
          "
        />

        {/* Dynamic Mobile Gradient Overlay */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/95
            via-black/40
            to-transparent
            lg:bg-gradient-to-r
            lg:from-black/80
            lg:via-black/30
            lg:to-transparent
          "
        />

        {/* Content Glass Panel */}
        <div
          className={`
            absolute
            bottom-4
            left-4
            right-4
            sm:bottom-6
            sm:left-6
            sm:right-6
            lg:bottom-10
            
            ${
              reverse
                ? "lg:left-auto lg:right-10"
                : "lg:right-auto lg:left-10"
            }
            
            w-auto
            lg:w-[520px]
            rounded-[24px]
            lg:rounded-[32px]
            bg-white/5
            backdrop-blur-2xl
            border
            border-white/10
            p-6
            sm:p-8
            lg:p-10
          `}
        >
          {/* Accent Number */}
          <h1
            className="
              font-clash
              text-5xl
              lg:text-7xl
              text-white/10
              font-bold
              absolute
              right-6
              top-2
              lg:right-8
              lg:top-3
            "
          >
            {product.number}
          </h1>

          <span
            className="
              font-script
              text-2xl
              lg:text-4xl
              text-pink-400
            "
          >
            Expertise
          </span>

          <h2
            className="
              mt-1
              lg:mt-2
              font-clash
              text-2xl
              sm:text-3xl
              lg:text-5xl
              font-bold
              text-white
              leading-tight
            "
          >
            {product.title}
          </h2>

          <p
            className="
              mt-2
              text-pink-300
              uppercase
              tracking-[2px]
              lg:tracking-[3px]
              text-xs
              lg:text-sm
            "
          >
            {product.subtitle}
          </p>

          <p
            className="
              mt-4
              text-white/70
              leading-6
              lg:leading-8
              text-sm
              lg:text-base
              line-clamp-4
              sm:line-clamp-none
            "
          >
            {product.description}
          </p>

          <button
            className="
              group
              mt-6
              lg:mt-8
              flex
              items-center
              gap-3
              rounded-full
              bg-pink-500
              px-5
              py-3
              lg:px-7
              lg:py-4
              text-sm
              lg:text-base
              font-medium
              text-white
              hover:bg-pink-400
              duration-300
            "
          >
            Explore
            <ArrowRight
              size={18}
              className="duration-300 group-hover:translate-x-2"
            />
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default ProductCard;