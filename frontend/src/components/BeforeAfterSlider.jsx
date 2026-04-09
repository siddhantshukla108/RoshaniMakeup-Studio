import { useState } from "react";
import { motion } from "framer-motion";

const transformations = [
  {
    id: "bridal-1",
    category: "Bridal Makeup",
    before: "https://images.unsplash.com/photo-1596472537353-3a88f1cd94fa?w=600&q=80", // Placeholders
    after: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80",
    note: "Soft-glam bridal makeover with dewy base and defined eyes.",
  },
  {
    id: "hair-1",
    category: "Hair Styling",
    before: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
    after: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80",
    note: "Dry, frizzy hair restored with spa + styling into glossy waves.",
  },
];

const categories = ["All", "Bridal Makeup", "Hair Styling"];

function BeforeAfterItem({ item }) {
  const [sliderValue, setSliderValue] = useState(55);

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className="bg-[#121212] border border-[#D4AF37]/20 rounded-sm overflow-hidden shadow-2xl"
    >
      <div className="grid md:grid-cols-2 gap-0">
        {/* Image Slider */}
        <div className="relative p-4 md:p-6">
          <div className="relative rounded-sm overflow-hidden border border-white/5">
            <div className="relative w-full h-64 md:h-80 bg-black">
              {/* Before */}
              <img
                src={item.before}
                alt="Before"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover grayscale"
              />
              {/* After with clip */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderValue}%` }}
              >
                <img
                  src={item.after}
                  alt="After"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Divider Line (Gold) */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]"
                style={{ left: `${sliderValue}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center shadow-lg">
                    <div className="w-1 h-3 bg-black/50 mx-[1px]"></div>
                    <div className="w-1 h-3 bg-black/50 mx-[1px]"></div>
                </div>
              </div>

              {/* Labels */}
              <div className="absolute top-3 left-3 bg-black/80 text-[10px] px-3 py-1 rounded-sm uppercase tracking-widest text-white border border-white/10">
                Before
              </div>
              <div className="absolute top-3 right-3 bg-[#D4AF37] text-[10px] px-3 py-1 rounded-sm uppercase tracking-widest text-black font-bold">
                After
              </div>
            </div>

            {/* Slider Control */}
            <div className="mt-4 flex flex-col items-center gap-2">
              <input
                type="range"
                min={0}
                max={100}
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="w-full accent-[#D4AF37] cursor-pointer"
                aria-label="Drag slider to compare before and after images"
              />
              <p className="text-[10px] text-gray-500 tracking-widest uppercase">
                Drag to compare
              </p>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 md:p-8 flex flex-col justify-center border-l border-white/5">
          <p className="text-xs tracking-[0.25em] uppercase text-[#D4AF37] mb-2 font-bold">
            {item.category}
          </p>
          <h3 className="text-xl md:text-2xl font-serif text-white mb-3">
            Premium Transformation
          </h3>
          <p className="text-sm text-gray-400 mb-4 leading-relaxed">{item.note}</p>
          <p className="text-xs text-gray-600">
            *Results may vary based on skin type and lighting conditions.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function BeforeAfterSlider() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? transformations
      : transformations.filter((t) => t.category === activeCategory);

  return (
    <section className="bg-[#050505] text-white py-20 font-sans">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <p className="tracking-[0.3em] uppercase text-xs text-[#D4AF37] mb-3 font-bold">
            Real Transformations
          </p>
          <h2 className="text-3xl md:text-4xl font-serif mb-3 text-white">
            Before & After <span className="text-[#D4AF37]">Elegance</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            See the artistry behind the Roshani MakeupStudio touch.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all ${
                activeCategory === cat
                  ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                  : "bg-transparent text-gray-500 border-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Items */}
        <div className="space-y-10">
          {filtered.map((item) => (
            <BeforeAfterItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}