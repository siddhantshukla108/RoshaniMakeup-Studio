import { motion } from "framer-motion";
import { FiAward, FiUsers, FiClock, FiHeart, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { fadeInUp, staggerContainer } from "../utils/animations";

const About = () => {
  // Team Data
  const team = [
    { name: "Roshani Singh", role: "Founder & Master Artist", img: "https://images.unsplash.com/photo-1595476106812-d27813d24e6c?auto=format&fit=crop&q=80&w=800" },
    { name: "Elena Rodriguez", role: "Senior Hair Stylist", img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800" },
    { name: "Priya Sharma", role: "Bridal Specialist", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" },
    { name: "Jessica Lee", role: "Nail Technician", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <div className="relative pt-28 pb-10 overflow-hidden bg-[#050505] text-[#F3F4F6] font-sans selection:bg-[#D4AF37] selection:text-black">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full mix-blend-screen blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full mix-blend-screen blur-[120px] pointer-events-none" />

      {/* 1. HEADER SECTION */}
      <div className="container mx-auto px-6 mb-24 text-center relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <span className="text-[#D4AF37] font-bold tracking-[0.3em] uppercase text-[10px] bg-[#D4AF37]/10 px-4 py-1.5 rounded-full border border-[#D4AF37]/20 inline-block mb-6">
            Since 2015
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mt-2 mb-6">
            The Legacy of <span className="text-[#D4AF37]">Elegance</span>
          </h1>
          <div className="w-16 h-[1px] bg-[#D4AF37] mx-auto opacity-60"></div>
        </motion.div>
      </div>

      {/* 2. OUR STORY (Split Layout) */}
      <div className="container mx-auto px-6 mb-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image with Gold Frame Effect */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* The Gold Border Frame */}
            <div className="absolute top-[-20px] left-[-20px] w-full h-full border border-[#D4AF37]/30 rounded-sm z-0 hidden md:block"></div>
            
            <div className="relative z-10 h-[500px] overflow-hidden rounded-sm border border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80&w=1000" 
                alt="Roshani MakeupStudio luxury salon interior" 
                loading="lazy"
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 hover:scale-105"
              />
            </div>
            
            {/* Floating Badge — Issue #15: Replaced fake award claim */}
            <div className="absolute bottom-8 -right-6 z-20 bg-[#121212] p-6 rounded-sm shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] border border-[#D4AF37]/20 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="text-[#D4AF37]"><FiAward size={32} /></div>
                <div>
                  <p className="font-serif text-xl text-white">10+ Years</p>
                  <p className="text-xs text-gray-400 uppercase tracking-widest">Trusted Excellence</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-serif font-bold text-white leading-tight">
              Where Artistry Meets <br/>
              <span className="text-[#D4AF37]">Luxury Experience</span>
            </h2>
            
            <p className="text-gray-400 leading-relaxed text-lg font-light">
              At Roshani MakeupStudio, beauty is more than a service—it is a ritual. Founded by industry veterans, we set out to create a sanctuary where modern techniques blend seamlessly with timeless elegance.
            </p>
            
            <p className="text-gray-400 leading-relaxed font-light">
              We believe that true luxury lies in the details. From our internationally sourced products to our private, appointment-only ambience, every element is curated to make you feel like royalty.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
              {[
                { icon: FiClock, num: "10+", text: "Years Exp." },
                { icon: FiUsers, num: "5k+", text: "Happy Brides" },
                { icon: FiHeart, num: "100%", text: "Satisfaction" },
              ].map((stat) => (
                <div key={stat.text}>
                  <div className="font-serif text-3xl text-[#D4AF37] mb-1">{stat.num}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{stat.text}</div>
                </div>
              ))}
            </div>
            
            <div className="pt-4">
              <Link to="/contact">
                <button
                  className="px-8 py-3 bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 uppercase tracking-widest text-xs font-bold rounded-sm flex items-center gap-2"
                  aria-label="Book a consultation"
                >
                  Book Consultation <FiArrowRight />
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3. TEAM SECTION */}
      <section className="bg-[#080808] py-24 border-t border-[#D4AF37]/10 relative">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center mb-16"
          >
            <p className="text-[#D4AF37] font-bold tracking-[0.3em] uppercase text-[10px] mb-3">
               The Artisans
            </p>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white">Meet Our Experts</h2>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {team.map((member) => (
              <motion.div 
                key={member.name}
                variants={fadeInUp}
                className="group relative overflow-hidden rounded-sm bg-[#121212] border border-white/5 hover:border-[#D4AF37]/40 transition-all duration-500"
              >
                {/* Image */}
                <div className="h-[350px] overflow-hidden relative">
                  <div className="absolute inset-0 bg-[#D4AF37]/10 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <img 
                    src={member.img} 
                    alt={`${member.name} — ${member.role}`} 
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[100%] group-hover:grayscale-0" 
                  />
                </div>
                
                {/* Content Overlay */}
                <div className="p-6 text-center relative z-20 bg-[#121212]">
                  <h3 className="text-lg font-serif font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors">{member.name}</h3>
                  <p className="text-gray-500 text-[10px] uppercase tracking-widest font-bold">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default About;