import { motion } from "framer-motion";

const TimelineCard = ({ item, index }) => {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      whileHover={{
        y: -8,
      }}
      className="w-full flex justify-center"
    >
      <div
        className="
          group
          relative
          w-full
          max-w-[340px]
          rounded-[28px]
          border
          border-white/10
          bg-[#1A1A24]/90
          backdrop-blur-xl
          p-7
          transition-all
          duration-500
          hover:border-pink-400
          hover:shadow-[0_0_45px_rgba(236,72,153,.20)]
        "
      >
        {/* Background Hover Glow */}
        <div
          className="
            absolute
            inset-0
            rounded-[28px]
            bg-gradient-to-br
            from-pink-500/10
            to-transparent
            opacity-0
            group-hover:opacity-100
            duration-500
            pointer-events-none
          "
        />

        {/* Icon Wrapper */}
        <div
          className="
            relative
            z-10
            h-16
            w-16
            rounded-full
            bg-gradient-to-br
            from-pink-500
            to-pink-700
            flex
            items-center
            justify-center
            text-white
            shadow-lg
            duration-500
            group-hover:rotate-12
            group-hover:scale-110
          "
        >
          <Icon size={28} />
        </div>

        {/* Title */}
        <h3
          className="
            relative
            z-10
            mt-6
            font-clash
            text-2xl
            font-semibold
            text-white
          "
        >
          {item.title}
        </h3>

        {/* Description */}
        <p
          className="
            relative
            z-10
            mt-4
            leading-7
            text-white/70
            text-sm
          "
        >
          {item.description}
        </p>
      </div>
    </motion.div>
  );
};

export default TimelineCard;