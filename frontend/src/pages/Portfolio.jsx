import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import { staggerContainer } from "../utils/animations";

const portfolioData = [
  { id: 1, category: "Bridal", title: "Royal Wedding Glow", img: "https://images.unsplash.com/photo-1596472537353-3a88f1cd94fa?w=800&q=80" },
  { id: 2, category: "Hair", title: "Blonde Balayage", img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80" },
  { id: 3, category: "Makeup", title: "Editorial Glam", img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80" },
  { id: 4, category: "Nails", title: "Minimalist Gel Art", img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80" },
  { id: 5, category: "Bridal", title: "Classic Sangeet Look", img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80" },
  { id: 6, category: "Hair", title: "Textured Bob Cut", img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80" },
  { id: 7, category: "Makeup", title: "Soft Glam Night", img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=800&q=80" },
  { id: 8, category: "Bridal", title: "Modern Reception Look", img: "https://images.unsplash.com/photo-1546167889-0b425305d069?w=800&q=80" },
  { id: 9, category: "Nails", title: "Chrome Extensions", img: "https://images.unsplash.com/photo-1632345031635-931340421362?w=800&q=80" },
];

const categories = ["All", "Bridal", "Makeup", "Hair", "Nails"];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80 },
  },
};

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredItems =
    activeFilter === "All"
      ? portfolioData
      : portfolioData.filter((item) => item.category === activeFilter);

  return (
    <div className="relative pt-28 pb-20 min-h-screen bg-[#050505] text-[#F3F4F6] overflow-hidden font-sans selection:bg-[#D4AF37] selection:text-black">
      
      {/* Background Decor (Subtle Gold Smoke) */}
      <motion.div 
         animate={{ scale: [1, 1.1, 1], rotate: [0, 45, 0] }}
         transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
         className="absolute top-20 left-0 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full mix-blend-screen blur-[100px] pointer-events-none"
      />
      <motion.div 
         animate={{ scale: [1, 1.2, 1], x: [0, 100, 0] }}
         transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
         className="absolute bottom-40 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full mix-blend-screen blur-[100px] pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#D4AF37] font-bold tracking-[0.3em] uppercase text-[10px] bg-[#D4AF37]/10 px-4 py-1.5 rounded-full border border-[#D4AF37]/20 inline-block mb-4">
              Our Gallery
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-white">
              The Art of{" "}
              <span className="text-[#D4AF37]">Timeless Beauty</span>
            </h1>
            <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
              A curated showcase of bridal, hair, makeup and nail transformations
              that tell stories of confidence and elegance.
            </p>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="mb-14">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveFilter(cat)}
                aria-label={`Filter by ${cat}`}
                className={`px-6 py-2 rounded-full font-bold uppercase tracking-widest transition-all duration-300 text-[10px] md:text-xs border ${
                  activeFilter === cat
                    ? "bg-[#D4AF37] border-[#D4AF37] text-black shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                    : "bg-transparent border-[#D4AF37]/30 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit={{
                  opacity: 0,
                  scale: 0.9,
                  transition: { duration: 0.2 },
                }}
                className="group relative h-[420px] rounded-lg overflow-hidden cursor-pointer border border-[#D4AF37]/20 bg-[#121212]"
              >
                {/* Image with Grayscale to Color Effect */}
                <img
                  src={item.img}
                  alt={`${item.title} — ${item.category} portfolio piece`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 grayscale-[100%] group-hover:grayscale-0 opacity-90 group-hover:opacity-100"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-end p-7">
                  
                  <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-3 bg-black/50 px-3 py-1 rounded-full backdrop-blur-sm border border-[#D4AF37]/30 w-fit">
                    {item.category}
                  </span>
                  
                  <h3 className="text-2xl md:text-3xl font-serif text-white mb-3 drop-shadow-lg">
                    {item.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-300 translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                    <span>View Details</span>
                    <FiArrowRight className="text-[#D4AF37] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-500 mt-20 text-sm md:text-base"
          >
            No projects found in this category.
          </motion.p>
        )}
      </div>

      {/* Before/After Slider Section */}
      <div className="mt-20 border-t border-[#D4AF37]/20">
        <BeforeAfterSlider />
      </div>
    </div>
  );
};

export default Portfolio;