import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaInstagram, FaFacebookF, FaPinterest, FaTwitter } from "react-icons/fa";

const footerLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const socialLinks = [
  { Icon: FaInstagram, href: "https://instagram.com", label: "Follow us on Instagram" },
  { Icon: FaFacebookF, href: "https://facebook.com", label: "Follow us on Facebook" },
  { Icon: FaPinterest, href: "https://pinterest.com", label: "Follow us on Pinterest" },
  { Icon: FaTwitter, href: "https://twitter.com", label: "Follow us on Twitter" },
];

const Footer = () => {
  return (
    <footer className="bg-[#050505] text-gray-300 pt-20 pb-10 border-t border-[#D4AF37]/20 relative overflow-hidden font-sans">

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-4 gap-12">

        {/* BRAND */}
        <div className="space-y-5">
          <h2 className="text-2xl font-serif">
            <span className="text-white">Roshani</span>
            <span className="text-[#D4AF37] italic">MakeupStudio</span>
          </h2>
          <p className="text-gray-500 leading-relaxed text-sm">
            Where elegance meets perfection. Discover luxury beauty crafted by experts.
          </p>
          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={{ y: -4, borderColor: "#D4AF37", color: "#D4AF37" }}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all"
              >
                <social.Icon size={14} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* LINKS — Issue #6: Fixed Home link using proper path mapping */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#D4AF37] mb-6">Explore</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            {footerLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="hover:text-white transition-colors block">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#D4AF37] mb-6">Services</h3>
          <ul className="space-y-3 text-sm text-gray-400">
             {["Bridal Makeup", "Hair Spa", "Facials", "Nail Art", "Skin Treatment"].map(item => (
               <li key={item}>
                 <Link to="/services" className="hover:text-white cursor-pointer transition-colors">
                   {item}
                 </Link>
               </li>
             ))}
          </ul>
        </div>

        {/* NEWSLETTER — Issue #11: Added basic alert for newsletter */}
        <div className="bg-[#121212] p-6 rounded-sm border border-white/5">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-4">Newsletter</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const email = e.target.elements.email.value;
              if (email) {
                alert(`Thank you! We'll send updates to ${email}`);
                e.target.reset();
              }
            }}
            className="space-y-3"
          >
             <input
               name="email"
               type="email"
               required
               className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 text-white text-sm focus:border-[#D4AF37] outline-none transition-colors"
               placeholder="Your email address"
               aria-label="Email address for newsletter"
             />
             <button
               type="submit"
               className="w-full bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-wider py-3 hover:bg-[#C5A028] transition flex items-center justify-center gap-2"
               aria-label="Subscribe to newsletter"
             >
               Subscribe
             </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/5 mt-16 pt-8 text-center text-gray-600 text-xs uppercase tracking-wide">
        <p>© {new Date().getFullYear()} RoshaniMakeupStudio — All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;