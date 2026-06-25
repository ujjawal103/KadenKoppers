import BackgroundEffects from "./BackgroundEffects";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28 lg:pt-32">
      <BackgroundEffects />

      <div
        className="
          relative
          z-10
          h-full
          max-w-7xl
          mx-auto
          px-6
          lg:px-10
          grid
          lg:grid-cols-2
          items-center
          gap-10
        "
      >
        <HeroContent />

        <HeroImage />
      </div>
    </section>
  );
};

export default Hero;