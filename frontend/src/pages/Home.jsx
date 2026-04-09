import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import TestimonialSection from "../components/TestimonialSection";
import { fadeInUp, staggerContainer } from "../utils/animations";

const Home = () => {
  return (
    <div className="overflow-hidden bg-[#050505] text-[#F3F4F6] font-sans selection:bg-[#D4AF37] selection:text-black">

      {/* 1. HERO SECTION */}
      <section className="relative h-[90vh] md:h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069')",
          }}
        >
          {/* Heavy Dark Overlay for Gold Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-[#050505]" />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block py-1.5 px-4 border border-[#D4AF37]/30 rounded-full bg-black/40 backdrop-blur-md text-[11px] tracking-[0.3em] uppercase mb-6 text-[#D4AF37]"
          >
            Luxury Beauty Atelier
          </motion.span>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight text-white"
          >
            Unforgettable
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FFE5B4] via-[#D4AF37] to-[#C5A028] drop-shadow-sm">
              Beauty Moments.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-base md:text-lg text-gray-300 mb-10 font-light max-w-2xl mx-auto leading-relaxed"
          >
            From couture bridal looks to everyday elegance, Roshani MakeupStudio crafts bespoke transformations with a touch of royalty.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex gap-5 justify-center flex-wrap">
            {/* Primary Button: Gold Gradient */}
            <Link to="/services">
              <button
                className="px-8 py-3.5 rounded-full font-bold text-sm tracking-widest uppercase bg-gradient-to-r from-[#D4AF37] to-[#B38B26] text-black shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] hover:scale-105 transition-all"
                aria-label="Explore our beauty services"
              >
                Explore Services
              </button>
            </Link>
            
            {/* Secondary Button: Transparent with Gold Border */}
            <Link to="/portfolio">
              <button
                className="px-8 py-3.5 rounded-full font-bold text-sm tracking-widest uppercase bg-transparent border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all flex items-center gap-2"
                aria-label="View our portfolio gallery"
              >
                View Portfolio <FiArrowRight />
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. SERVICES PREVIEW - Gold & Black */}
      <section className="py-24 bg-[#0a0a0a] relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.08),_transparent_60%)]" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <p className="tracking-[0.3em] uppercase text-xs text-[#D4AF37] mb-3 font-bold">
              Our Signatures
            </p>
            <h2 className="text-3xl md:text-5xl font-serif mb-4 text-white">Curated Luxury Services</h2>
            <div className="w-20 h-[1px] bg-[#D4AF37] mx-auto opacity-50" />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { title: "Bridal Couture", img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600" },
              { title: "Haute Hair Styling", img: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600" },
              { title: "Luxe Spa Rituals", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600" },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="group relative h-96 rounded-sm overflow-hidden cursor-pointer border border-[#D4AF37]/20"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-8">
                  <h3 className="text-2xl text-[#F3F4F6] font-serif mb-2 group-hover:text-[#D4AF37] transition-colors">{item.title}</h3>
                  <p className="text-xs text-gray-400 flex items-center gap-2 uppercase tracking-wide">
                    Discover <FiArrowRight className="text-[#D4AF37]" />
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. TESTIMONIALS */}
      <TestimonialSection />

      {/* 4. BOOKING SECTION - Links to Contact instead of broken non-functional form */}
      <section className="py-24 relative flex items-center justify-center bg-[#050505] overflow-hidden">
        {/* Subtle Gold Glows */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight text-white">
              Reserve Your <br/>
              <span className="text-[#D4AF37]">Signature Look.</span>
            </h2>

            <p className="text-gray-400 mb-8 text-lg leading-relaxed">
              Secure your session with our senior artists.
              Enjoy <span className="text-white font-bold border-b border-[#D4AF37]">20% off</span> on your first appointment.
            </p>

            <ul className="space-y-4">
              {[
                "Private, appointment-only ambience",
                "International & dermat-tested products",
                "Certified, experienced professionals",
              ].map((text) => (
                <li key={text} className="flex items-center gap-3 text-gray-300 font-light">
                  <div className="p-1 rounded-full border border-[#D4AF37]/50 text-[#D4AF37]"><FiCheckCircle size={14} /></div>
                  {text}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* RIGHT - CTA Card (replaces broken form) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="bg-[#121212] border border-[#D4AF37]/20 rounded-2xl p-8 md:p-12 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] relative text-center"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#D4AF37] rounded-b-lg"></div>

            <h3 className="text-3xl font-serif font-bold text-white mt-4 mb-4">
              Ready to <span className="text-[#D4AF37]">Glow?</span>
            </h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Fill out our booking form and our concierge team will get back to you within 24 hours.
            </p>

            <Link to="/contact">
              <button
                className="w-full bg-[#D4AF37] text-black font-bold text-sm tracking-widest uppercase py-4 rounded-lg hover:bg-[#B38B26] transition-all transform hover:translate-y-[-2px] shadow-lg"
                aria-label="Go to booking form"
              >
                Book Your Appointment →
              </button>
            </Link>

            <p className="text-gray-500 text-xs mt-6 uppercase tracking-widest">
              Mon–Sat • 10 AM – 8 PM
            </p>
          </motion.div>

        </div>
      </section>
    </div>
  );
};

export default Home;