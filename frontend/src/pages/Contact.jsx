import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FiMapPin, FiPhone, FiMail, FiSend } from "react-icons/fi";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
      await axios.post(`${API_URL}/api/appointments`, formData);
      setStatus("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#050505] text-[#F3F4F6] relative overflow-hidden font-sans selection:bg-[#D4AF37] selection:text-black">
      
      {/* Background Decorative Glows (Gold Edition) */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 22, repeat: Infinity }}
        className="absolute top-10 right-[-100px] w-[480px] h-[480px] bg-[#D4AF37]/20 rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1.1, 1.25, 1.1], opacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: 26, repeat: Infinity }}
        className="absolute bottom-16 left-[-120px] w-[520px] h-[520px] bg-[#D4AF37]/10 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-start">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-10"
        >
          <div>
            <span className="text-[#D4AF37] font-bold tracking-[0.3em] uppercase text-[10px] bg-[#D4AF37]/10 px-4 py-1.5 rounded-full border border-[#D4AF37]/20">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-6 text-white">
              Connect With Us
            </h2>
          </div>
          
          <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-lg">
            Whether you have a question, want to schedule a session, or need guidance for your special day — our concierge team is here to assist.
          </p>

          {/* INFO CARDS - Premium Matte Black Style */}
          <div className="grid gap-5">
            {[
              {
                Icon: FiMapPin,
                title: "Visit Atelier",
                desc: "123 Beauty Lane, Fashion City, NY 10012",
              },
              {
                Icon: FiPhone,
                title: "Concierge",
                desc: "+1 (234) 567-890 • Mon–Sat, 10am–8pm",
              },
              {
                Icon: FiMail,
                title: "Inquiries",
                desc: "hello@glamourglow.com",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ x: 5 }}
                className="flex items-start gap-5 p-6 bg-[#121212] border border-white/5 hover:border-[#D4AF37]/30 rounded-xl transition-colors duration-300 group"
              >
                <div className="bg-[#1A1A1A] p-3.5 rounded-full text-[#D4AF37] border border-[#D4AF37]/10 group-hover:bg-[#D4AF37] group-hover:text-black transition-all">
                  <item.Icon size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-white mb-1 group-hover:text-[#D4AF37] transition-colors">{item.title}</h4>
                  <p className="text-gray-500 text-sm tracking-wide">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* MAP - Dark Border */}
          <div className="rounded-xl overflow-hidden border border-[#D4AF37]/20 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] h-64 grayscale hover:grayscale-0 transition-all duration-700">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1623348234892!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen=""
            />
          </div>
        </motion.div>

        {/* RIGHT FORM - Gold Accents */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[#121212] border border-[#D4AF37]/20 rounded-2xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.7)] p-8 md:p-12 relative overflow-hidden"
        >
          {/* Subtle top gold bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50"></div>

          <h3 className="text-3xl md:text-4xl font-serif font-bold mb-8 text-white">
            Send a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            {["name", "email"].map((field, idx) => (
              <div key={idx} className="space-y-2">
                <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest ml-1">{field}</label>
                <input
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  required
                  placeholder={`Your ${field}`}
                  value={formData[field]}
                  onChange={handleChange}
                  className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-4 text-white placeholder-gray-600 focus:outline-none focus:bg-[#202020] focus:border-[#D4AF37] transition-all"
                  aria-label={`Enter your ${field}`}
                />
              </div>
            ))}

            <div className="space-y-2">
              <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest ml-1">Message</label>
              <textarea
                name="message"
                rows="5"
                required
                placeholder="How can we help you?"
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-4 text-white placeholder-gray-600 focus:outline-none focus:bg-[#202020] focus:border-[#D4AF37] transition-all resize-none"
                aria-label="Enter your message"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              type="submit"
              className="w-full py-4 bg-[#D4AF37] text-black font-bold uppercase tracking-widest rounded-lg shadow-lg hover:bg-[#C5A028] transition flex items-center justify-center gap-2 text-sm disabled:opacity-70"
            >
              {loading ? "Sending..." : <>Send Message <FiSend /></>}
            </motion.button>

            {status && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`text-center font-medium mt-4 text-sm ${
                  status.includes("success") ? "text-green-400" : "text-red-400"
                }`}
              >
                {status}
              </motion.p>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;