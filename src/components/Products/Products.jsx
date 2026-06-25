import { useLayoutEffect, useRef } from "react";
import ProductCard from "./ProductCard";
import products from "./productData";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Ensure ScrollTrigger is properly registered
gsap.registerPlugin(ScrollTrigger);

const Products = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      // Only execute the stacking animation on desktop screens
      const cards = gsap.utils.toArray(".product-card");
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;
        
        gsap.to(card, {
          scale: 0.92,
          opacity: 0.6,
          ease: "none",
          scrollTrigger: {
            trigger: cards[index + 1],
            start: "top 85%",
            end: "top 20%",
            scrub: true,
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        bg-[#07070A]
        py-20
        lg:py-40
        overflow-x-hidden
      "
    >
      {/* Background Radial Glow */}
      <div
        className="
          absolute
          left-1/2
          top-0
          -translate-x-1/2
          w-[320px]
          h-[320px]
          sm:w-[500px]
          sm:h-[500px]
          lg:w-[700px]
          lg:h-[700px]
          rounded-full
          bg-pink-500/10
          blur-[80px]
          sm:blur-[120px]
          lg:blur-[180px]
          pointer-events-none
        "
      />

      {/* Header Info */}
      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          px-4
          mb-16
          lg:mb-28
          text-center
        "
      >
        <p
          className="
            font-script
            text-4xl
            sm:text-5xl
            lg:text-6xl
            text-pink-400
          "
        >
          Our Products
        </p>

        <h2
          className="
            mt-2
            font-clash
            text-4xl
            sm:text-5xl
            lg:text-6xl
            font-bold
            text-white
            leading-tight
          "
        >
          Crafted For
          <span className="text-pink-500"> Every Vision</span>
        </h2>
      </div>

      {/* Products Stack */}
      <div className="relative w-full">
        {products.map((product, index) => (
          <div
            key={product.id}
            className="product-card w-full"
          >
            <ProductCard
              product={product}
              index={index}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;