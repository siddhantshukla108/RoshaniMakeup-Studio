import { motion } from "framer-motion";
import { fadeInUp as cardVariants, staggerContainer as containerVariants } from "../utils/animations";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Bridal Makeup",
    text: "They made my wedding day unforgettable. The makeup stayed flawless for hours and I felt like an absolute queen.",
  },
  {
    name: "Neha Verma",
    role: "Hair Spa & Styling",
    text: "My hair has never felt this healthy and luxurious. The staff really understands what suits your face & personality.",
  },
  {
    name: "Simran Kaur",
    role: "Skin & Glow",
    text: "From dull skin to a radiant glow in just a few sessions. The ambiance, music, everything feels so premium.",
  },
];

// Using shared animation variants from utils/animations.js

export default function TestimonialSection() {
  return (
    <section className="bg-[#050505] text-white py-24 relative overflow-hidden font-sans">
      {/* Subtle gold glow background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.1),_transparent_60%)]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <motion.p
            variants={cardVariants}
            className="tracking-[0.3em] uppercase text-xs text-[#D4AF37] mb-3 font-bold"
          >
            Loved By Clients
          </motion.p>
          <motion.h2
            variants={cardVariants}
            className="text-3xl md:text-5xl font-serif mb-4 text-white"
          >
            Stories of <span className="text-[#D4AF37]">Elegance.</span>
          </motion.h2>
          <motion.p
            variants={cardVariants}
            className="text-gray-400 text-sm md:text-base max-w-xl mx-auto"
          >
            Real experiences from women who entrusted their big days, big
            moments, and everyday confidence to us.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              className="relative bg-[#121212] border border-white/5 rounded-xl p-8 shadow-xl hover:-translate-y-2 hover:border-[#D4AF37]/30 transition-all duration-300"
            >
              <div className="absolute -top-6 left-8 w-12 h-12 rounded-full border border-[#D4AF37] flex items-center justify-center bg-[#050505] text-[#D4AF37] text-2xl shadow-lg">
                &#10077;
              </div>
              <p className="text-sm text-gray-300 mt-6 mb-8 leading-relaxed italic">
                "{t.text}"
              </p>
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <div>
                  <p className="font-serif text-lg text-white">
                    {t.name}
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-[#D4AF37]">
                    {t.role}
                  </p>
                </div>
                <div className="flex gap-1 text-[#D4AF37] text-xs">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}