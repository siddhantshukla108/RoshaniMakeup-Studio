import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { fadeInUp } from "../utils/animations";

const NotFound = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#050505] text-[#F3F4F6] font-sans selection:bg-[#D4AF37] selection:text-black overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="relative z-10 text-center px-6"
      >
        <h1 className="text-8xl md:text-9xl font-serif font-bold text-[#D4AF37] mb-4">
          404
        </h1>
        <p className="text-xl md:text-2xl font-serif text-white mb-3">
          Page Not Found
        </p>
        <p className="text-gray-400 text-sm md:text-base mb-10 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get you back to something beautiful.
        </p>
        <Link to="/">
          <button
            className="px-8 py-3.5 rounded-full font-bold text-sm tracking-widest uppercase bg-gradient-to-r from-[#D4AF37] to-[#B38B26] text-black shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] hover:scale-105 transition-all"
            aria-label="Go back to homepage"
          >
            Back to Home
          </button>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
