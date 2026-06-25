import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Hotel,
  Landmark,
  House,
} from "lucide-react";

import AboutImage from "../../assets/images/aboutus.jpg";

const services = [
  {
    icon: <Building2 size={20} />,
    title: "Commercial Construction",
  },
  {
    icon: <House size={20} />,
    title: "Luxury Residences",
  },
  {
    icon: <Hotel size={20} />,
    title: "Hotels & Banquets",
  },
  {
    icon: <Landmark size={20} />,
    title: "Infrastructure Projects",
  },
];

const About = () => {
  return (
    <section className="relative py-28 bg-[#07070A] overflow-hidden">

      <div className="absolute -left-40 top-0 w-[450px] h-[450px] rounded-full bg-pink-500/10 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="relative"
          >

            <img
              src={AboutImage}
              alt=""
              className="
                rounded-[30px]
                object-cover
                w-full
                h-[620px]
                shadow-2xl
              "
            />

            <div
              className="
                absolute
                -bottom-8
                left-8
                rounded-3xl
                bg-white/10
                backdrop-blur-xl
                border
                border-white/10
                px-8
                py-6
              "
            >
              <h2 className="font-clash text-4xl text-pink-400">
                20+
              </h2>

              <p className="text-white/70">
                Years Experience
              </p>

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
          >

            <p className="font-script text-5xl text-pink-400">
              About Us
            </p>

            <h2
              className="
                mt-3
                font-clash
                text-5xl
                leading-tight
                font-bold
              "
            >
              Building
              <br />
              Excellence
              <span className="text-pink-500"> Since 2002</span>
            </h2>

            <p
              className="
                mt-8
                text-white/65
                leading-8
              "
            >
              KADEN KOPPERS INDIA PVT. LTD., a proud B&K Group
              company, brings more than two decades of expertise in
              construction, architecture and premium interior solutions.
              Our experienced professionals deliver innovative,
              high-quality projects with a commitment to excellence,
              timely execution and customer satisfaction.
            </p>

            {/* Services */}

            <div className="grid grid-cols-2 gap-5 mt-10">
              {services.map((item) => (
                <div
                  key={item.title}
                  className="
                    flex
                    items-center
                    gap-4
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    p-5
                    hover:border-pink-400
                    duration-300
                  "
                >

                  <div className="text-pink-400">
                    {item.icon}
                  </div>

                  <span className="text-white/80">
                    {item.title}
                  </span>

                </div>

              ))}

            </div>
            <button
              className="
                mt-10
                flex
                items-center
                gap-3
                rounded-full
                bg-gradient-to-r
                from-pink-500
                to-pink-400
                px-7
                py-4
                font-semibold
                hover:scale-105
                duration-300
              "
            >
              Discover More
              <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;