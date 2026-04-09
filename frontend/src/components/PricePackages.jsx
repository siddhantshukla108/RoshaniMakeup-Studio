import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const packages = [
  {
    name: "Bridal Royal Package",
    price: "₹18,999",
    duration: "Full Day • On-location",
    features: [
      "HD Bridal Makeup & Hair",
      "Draping & Jewellery Setting",
      "Pre-bridal skin prep session",
      "Touch-up kit for the bride",
    ],
    highlighted: true,
  },
  {
    name: "Signature Glow Facial",
    price: "₹2,999",
    duration: "90 Minutes",
    features: [
      "Deep cleansing & exfoliation",
      "Glow-boosting mask & massage",
      "Hydrating serum infusion",
      "Custom after-care recommendation",
    ],
  },
  {
    name: "Luxe Hair Spa",
    price: "₹3,499",
    duration: "120 Minutes",
    features: [
      "Scalp analysis & consultation",
      "Intense repair hair spa",
      "Blow dry & soft curls",
      "Homecare routine guide",
    ],
  },
];

export default function PricePackages() {
  return (
    <section className="bg-[#050505] text-white py-20 font-sans">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="tracking-[0.3em] uppercase text-xs text-[#D4AF37] mb-3 font-bold">
            Curated Packages
          </p>
          <h2 className="text-3xl md:text-4xl font-serif mb-3 text-white">
            Crafted for <span className="text-[#D4AF37]">Every Occasion</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`relative rounded-xl border ${
                pkg.highlighted
                  ? "border-[#D4AF37] bg-[#121212] shadow-[0_0_30px_rgba(212,175,55,0.15)]"
                  : "border-white/10 bg-[#0a0a0a]"
              } p-8 flex flex-col group hover:border-[#D4AF37]/50 transition-colors duration-300`}
            >
              {pkg.highlighted && (
                <div className="absolute -top-3 right-0 left-0 mx-auto w-fit bg-[#D4AF37] text-black text-[10px] font-bold px-4 py-1 rounded-full tracking-widest uppercase shadow-lg">
                  Most Popular
                </div>
              )}

              <h3 className="text-xl font-serif mb-2 text-white">{pkg.name}</h3>
              <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-wide mb-1">{pkg.duration}</p>

              <div className="flex items-baseline gap-2 my-6 pb-6 border-b border-white/10">
                <span className="text-3xl font-serif text-white">
                  {pkg.price}
                </span>
              </div>

              <ul className="space-y-4 text-gray-400 text-sm mb-8 flex-1">
                {pkg.features.map((feat, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-[#D4AF37] mt-[2px] text-xs">◆</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <Link to="/contact">
                <button
                  className={`w-full py-3.5 rounded-sm font-bold text-xs uppercase tracking-widest transition-all ${
                    pkg.highlighted 
                    ? "bg-[#D4AF37] text-black hover:bg-white"
                    : "bg-transparent border border-white/20 text-white hover:border-[#D4AF37] hover:text-[#D4AF37]"
                  }`}
                  aria-label={`Book ${pkg.name}`}
                >
                  Book This Package
                </button>
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-[10px] uppercase tracking-wide text-gray-600 mt-10">
          *Prices may vary slightly based on customization
        </p>
      </div>
    </section>
  );
}