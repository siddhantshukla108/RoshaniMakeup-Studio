import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === "/";
  // If we scroll OR if we are NOT on home page, make navbar solid black
  const isSolid = scrolled || !isHomePage;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        isSolid
          ? "bg-[#050505]/90 backdrop-blur-md border-b border-[#D4AF37]/20 py-4 shadow-lg"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* LOGO */}
        <Link to="/" className="text-2xl md:text-3xl font-serif tracking-tight flex items-center group">
          <span className={`transition-colors duration-300 ${isSolid ? "text-white" : "text-white"}`}>
            Roshani
          </span>
          <span className="text-[#D4AF37] italic group-hover:text-white transition-colors duration-300">
            MakeupStudio
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map(link => {
            const active = location.pathname === link.path;
            return (
              <div key={link.name} className="relative group">
                <Link
                  to={link.path}
                  className={`transition-all duration-300 uppercase tracking-widest text-xs font-medium ${
                    isSolid 
                      ? "text-gray-300 hover:text-[#D4AF37]" 
                      : "text-gray-200 hover:text-white"
                  } ${active ? "text-[#D4AF37]" : ""}`}
                >
                  {link.name}
                </Link>
                {/* Gold Underline Animation */}
                <span className={`absolute -bottom-2 left-0 w-0 h-[1px] bg-[#D4AF37] transition-all duration-300 group-hover:w-full ${active ? "w-full" : ""}`}></span>
              </div>
            );
          })}

          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-7 py-2.5 rounded-sm font-bold text-xs uppercase tracking-widest transition-all shadow-md ${
                 isSolid
                 ? "bg-[#D4AF37] text-black hover:bg-white hover:text-black hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                 : "bg-white text-black hover:bg-[#D4AF37] hover:text-black hover:shadow-[0_0_15px_rgba(212,175,55,0.4)]"
              }`}
            >
              Book Now
            </motion.button>
          </Link>
        </div>

        {/* MOBILE MENU ICON */}
        <button
          className="text-2xl md:hidden text-[#D4AF37] hover:text-white transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#050505] border-t border-[#D4AF37]/20 overflow-hidden"
          >
            <div className="flex flex-col py-8 px-6 space-y-6 text-center">
              {navLinks.map(link => (
                <Link
                  key={link.name}
                  onClick={() => setIsOpen(false)}
                  to={link.path}
                  className={`text-sm uppercase tracking-widest font-medium transition-all ${
                     location.pathname === link.path 
                     ? "text-[#D4AF37]" 
                     : "text-gray-400 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setIsOpen(false)}>
                 <button className="w-full py-4 mt-4 bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest rounded-sm">
                    Book Appointment
                 </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;