// import { motion } from "framer-motion";
// import whyChooseData from "./whyChooseData";
// import WhyCard from "./WhyCard";

// const WhyChooseUs = () => {
//   return (
//     <section className="relative overflow-hidden bg-[#07070A] py-28">

//       {/* Background Glow */}

//       <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-[170px]" />

//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

//         {/* Heading */}

//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-20"
//         >
//           <p className="font-script text-5xl text-pink-400">
//             Why Choose Us
//           </p>

//           <h2 className="mt-3 font-clash text-4xl md:text-6xl font-bold">
//             Excellence In
//             <span className="text-pink-500"> Every Detail</span>
//           </h2>

//           <p className="mt-6 max-w-3xl mx-auto text-white/70 leading-8">
//             Every project is driven by innovation, precision and an unwavering
//             commitment to delivering world-class construction and interior
//             experiences.
//           </p>
//         </motion.div>

//         {/* Desktop Layout */}

//         <div className="hidden lg:grid grid-cols-3 gap-8 items-center">

//           {/* Left */}

//           <div className="space-y-8">
//             <WhyCard item={whyChooseData[0]} index={0} />
//             <WhyCard item={whyChooseData[3]} index={3} />
//           </div>

//           {/* Center */}

//           <motion.div
//             initial={{ scale: .8, opacity: 0 }}
//             whileInView={{ scale: 1, opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: .8 }}
//             className="
//               relative
//               h-[600px]
//               rounded-[40px]
//               overflow-hidden
//               border
//               border-pink-500/20
//               bg-gradient-to-br
//               from-pink-500/20
//               to-transparent
//               backdrop-blur-3xl
//               flex
//               flex-col
//               justify-center
//               items-center
//             "
//           >
//             {/* Glow */}

//             <div className="absolute h-72 w-72 rounded-full bg-pink-500/30 blur-[100px]" />

//             <div className="relative z-10 text-center">

//               <h1 className="font-clash text-8xl font-bold text-pink-400">
//                 20+
//               </h1>

//               <h3 className="mt-3 font-clash text-3xl font-semibold">
//                 Years of
//                 <br />
//                 Excellence
//               </h3>

//               <p className="mt-6 max-w-xs text-white/70 leading-8">
//                 Delivering premium architecture, interiors and construction
//                 solutions with passion and precision.
//               </p>

//             </div>

//           </motion.div>

//           {/* Right */}

//           <div className="space-y-8">
//             <WhyCard item={whyChooseData[1]} index={1} />
//             <WhyCard item={whyChooseData[2]} index={2} />
//             <WhyCard item={whyChooseData[4]} index={4} />
//             <WhyCard item={whyChooseData[5]} index={5} />
//           </div>

//         </div>

//         {/* Mobile */}

//         <div className="lg:hidden space-y-6">

//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="
//               rounded-[30px]
//               bg-gradient-to-br
//               from-pink-500
//               to-pink-700
//               p-10
//               text-center
//             "
//           >
//             <h1 className="font-clash text-6xl font-bold">
//               20+
//             </h1>

//             <p className="mt-2 text-xl font-semibold">
//               Years of Excellence
//             </p>
//           </motion.div>

//           {whyChooseData.map((item, index) => (
//             <WhyCard
//               key={item.id}
//               item={item}
//               index={index}
//             />
//           ))}

//         </div>

//       </div>
//     </section>
//   );
// };

// export default WhyChooseUs;



import { motion } from "framer-motion";
import whyChooseData from "./whyChooseData";
import TimelineCard from "./TimelineCard";

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-[#07070A] py-20 lg:py-32">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-[170px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 lg:mb-24"
        >
          <p className="font-script text-4xl sm:text-5xl text-pink-400">
            Why Choose Us
          </p>

          <h2 className="mt-3 font-clash text-4xl md:text-6xl font-bold text-white">
            Excellence In
            <span className="text-pink-500"> Every Detail</span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-white/70 leading-7 lg:leading-8 text-sm lg:text-base">
            Every project is driven by innovation, precision and an unwavering
            commitment to delivering world-class construction and interior
            experiences.
          </p>
        </motion.div>

        {/* Clean, Simple Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          
          {/* 20+ Years Excellence Hero Card inside the Grid */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="
              relative
              w-full
              max-w-[340px]
              h-full
              min-h-[380px]
              py-10
              px-6
              rounded-[28px]
              overflow-hidden
              border
              border-pink-500/20
              bg-gradient-to-br
              from-pink-500/10
              to-transparent
              backdrop-blur-3xl
              flex
              flex-col
              justify-center
              items-center
              text-center
              shadow-[0_20px_50px_rgba(0,0,0,0.3)]
              md:col-span-2
              lg:col-span-1
            "
          >
            <div className="absolute h-48 w-48 rounded-full bg-pink-500/20 blur-[60px] pointer-events-none" />

            <div className="relative z-10">
              <h1 className="font-clash text-6xl lg:text-7xl font-bold text-pink-400 leading-none">
                20+
              </h1>
              <h3 className="mt-4 font-clash text-2xl font-semibold text-white">
                Years of Excellence
              </h3>
              <p className="mt-4 text-white/70 text-sm leading-6">
                Delivering premium architecture, interiors and construction
                solutions with passion and precision.
              </p>
            </div>
          </motion.div>

          {/* Map through the features data directly */}
          {whyChooseData.map((item, index) => (
            <div key={item.id || index} className="w-full max-w-[340px]">
              <TimelineCard
                item={item}
                side="right" // Disables the directional shifting connectors for a clean card look
                index={index}
              />
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;