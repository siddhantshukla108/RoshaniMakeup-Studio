import { useState } from "react";
import { motion } from "framer-motion";
import { FiCheck, FiStar, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import PricePackages from "../components/PricePackages";
import { staggerContainer, cardVariants } from "../utils/animations";

// Static Data moved OUTSIDE component for instant access
const servicesData = [
  {
    id: 1,
    title: "Bridal Signature",
    price: "₹24,999",
    desc: "The ultimate bridal package for your special day. Includes HD makeup, draping and personalised styling.",
    features: ["HD/Airbrush Makeup", "Hair Styling & Draping", "Premium Lashes", "Pre-bridal Consultation"],
    img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=600&auto=format",
  },
  {
    id: 2,
    title: "Couture Hair Styling",
    price: "₹4,999",
    desc: "Transform your look with precision cuts, luxury blowouts and glossy styling.",
    features: ["Wash & Deep Conditioning", "Precision Cut", "Blowout & Styling", "Relaxing Scalp Massage"],
    img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format",
  },
  {
    id: 3,
    title: "Luxury Nail Art",
    price: "₹2,499",
    desc: "Custom extensions and designs that make every gesture feel like a statement.",
    features: ["Gel/Acrylic Extensions", "Cuticle Care", "Custom Art Design", "Hand Massage"],
    img: "https://images.unsplash.com/photo-1632345031635-931340421362?q=80&w=600&auto=format",
  },
  {
    id: 4,
    title: "Rejuvenating Spa",
    price: "₹5,999",
    desc: "A full-body ritual that melts away stress, leaving you recharged and glowing.",
    features: ["Aromatherapy Massage", "Exfoliating Scrub", "Steam / Hot Towel Ritual", "Detox Herbal Tea"],
    img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format",
  },
  {
    id: 5,
    title: "Glow Facial",
    price: "₹3,499",
    desc: "Deep cleansing and hydration to revive dull, tired skin for camera-ready glow.",
    features: ["Skin Analysis", "Deep Pore Cleansing", "Hydrating Mask", "LED Light Therapy"],
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=600&auto=format",
  },
  {
    id: 6,
    title: "Keratin Treatment",
    price: "₹8,999",
    desc: "Smooth, frizz-free hair with long-lasting shine using premium formulas.",
    features: ["Frizz Control", "Shine Enhancement", "Long-lasting Smoothness", "Hair Health Boost"],
    img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=600&auto=format",
  },
];

const Services = () => {
  return (
    <div className="relative pt-28 pb-20 min-h-screen bg-[#050505] text-[#F3F4F6] overflow-hidden font-sans selection:bg-[#D4AF37] selection:text-black">
      
      {/* Background Decor */}
      <div className="absolute -top-40 right-[-100px] w-[480px] h-[480px] bg-[#D4AF37]/10 rounded-full mix-blend-screen blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-160px] left-[-80px] w-[520px] h-[520px] bg-[#D4AF37]/5 rounded-full mix-blend-screen blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-[#D4AF37] font-bold tracking-[0.3em] uppercase text-[10px] bg-[#D4AF37]/10 px-4 py-1.5 rounded-full border border-[#D4AF37]/20">
            Our Expertise
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold mt-6 mb-4 text-white">
            Premium Beauty Menu
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Each service is thoughtfully designed to blend artistry, technique,
            and comfort for a truly elevated experience.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {servicesData.map((service) => (
            <ServiceCard key={service.id} service={service} variants={cardVariants} />
          ))}
        </motion.div>
      </div>

      <div className="mt-20 border-t border-[#D4AF37]/20 pt-10">
        <PricePackages />
      </div>
    </div>
  );
};

// Separated Card Component with skeleton loading
const ServiceCard = ({ service, variants }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -8 }}
      className="group bg-[#121212] rounded-xl overflow-hidden border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 hover:shadow-[0_0_30px_rgba(212,175,55,0.1)] transition-all duration-300 flex flex-col"
    >
      {/* Image Section with Skeleton Loader */}
      <div className="relative h-64 overflow-hidden bg-[#1a1a1a]">
        
        {/* Skeleton Pulse */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] via-[#222] to-[#1a1a1a] animate-pulse" />
        )}

        <img
          src={service.img}
          alt={service.title}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0 
            ${imageLoaded ? "opacity-100" : "opacity-0"}`}
        />
        
        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 border border-white/10 z-10">
          <FiStar className="text-[#D4AF37] fill-[#D4AF37]" size={12} /> 4.9
        </div>
      </div>

      {/* Content Section */}
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-serif text-white group-hover:text-[#D4AF37] transition-colors duration-300">
            {service.title}
          </h3>
          <span className="text-xl font-bold text-[#D4AF37] font-sans">
            {service.price}
          </span>
        </div>

        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          {service.desc}
        </p>

        <div className="mb-8 space-y-3">
          {service.features?.map((feature) => (
            <div key={feature} className="flex items-center text-xs text-gray-300 uppercase tracking-wide">
              <div className="min-w-[20px]">
                <FiCheck className="text-[#D4AF37]" size={14} />
              </div>
              <span>{feature}</span>
            </div>
          ))}
        </div>

        {/* Issue #13: Book button now navigates to contact */}
        <div className="mt-auto">
          <Link to="/contact">
            <button
              className="w-full py-4 rounded-sm bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest hover:bg-white transition-all duration-300 flex items-center justify-center gap-2"
              aria-label={`Book appointment for ${service.title}`}
            >
              Book Appointment <FiArrowRight />
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default Services;