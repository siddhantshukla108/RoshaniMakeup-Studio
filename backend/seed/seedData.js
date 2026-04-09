/**
 * Seed Script — Populates MongoDB with the same data currently hardcoded in the frontend.
 * 
 * Usage: node seed/seedData.js
 * 
 * ⚠️ This will CLEAR existing data in Services, Portfolio, Testimonials, and Packages collections
 *    before inserting seed data. Appointments are NOT affected.
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Service = require('../models/Service');
const Portfolio = require('../models/Portfolio');
const Testimonial = require('../models/Testimonial');
const Package = require('../models/Package');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/glamourglow';

// ─── SERVICES DATA ──────────────────────────────────────────────
const servicesData = [
  {
    title: "Bridal Signature",
    price: "₹24,999",
    description: "The ultimate bridal package for your special day. Includes HD makeup, draping and personalised styling.",
    features: ["HD/Airbrush Makeup", "Hair Styling & Draping", "Premium Lashes", "Pre-bridal Consultation"],
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=600&auto=format",
    rating: 4.9,
  },
  {
    title: "Couture Hair Styling",
    price: "₹4,999",
    description: "Transform your look with precision cuts, luxury blowouts and glossy styling.",
    features: ["Wash & Deep Conditioning", "Precision Cut", "Blowout & Styling", "Relaxing Scalp Massage"],
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format",
    rating: 4.9,
  },
  {
    title: "Luxury Nail Art",
    price: "₹2,499",
    description: "Custom extensions and designs that make every gesture feel like a statement.",
    features: ["Gel/Acrylic Extensions", "Cuticle Care", "Custom Art Design", "Hand Massage"],
    image: "https://images.unsplash.com/photo-1632345031635-931340421362?q=80&w=600&auto=format",
    rating: 4.9,
  },
  {
    title: "Rejuvenating Spa",
    price: "₹5,999",
    description: "A full-body ritual that melts away stress, leaving you recharged and glowing.",
    features: ["Aromatherapy Massage", "Exfoliating Scrub", "Steam / Hot Towel Ritual", "Detox Herbal Tea"],
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format",
    rating: 4.9,
  },
  {
    title: "Glow Facial",
    price: "₹3,499",
    description: "Deep cleansing and hydration to revive dull, tired skin for camera-ready glow.",
    features: ["Skin Analysis", "Deep Pore Cleansing", "Hydrating Mask", "LED Light Therapy"],
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=600&auto=format",
    rating: 4.9,
  },
  {
    title: "Keratin Treatment",
    price: "₹8,999",
    description: "Smooth, frizz-free hair with long-lasting shine using premium formulas.",
    features: ["Frizz Control", "Shine Enhancement", "Long-lasting Smoothness", "Hair Health Boost"],
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=600&auto=format",
    rating: 4.9,
  },
];

// ─── PORTFOLIO DATA ─────────────────────────────────────────────
const portfolioData = [
  { title: "Royal Wedding Glow", category: "Bridal", image: "https://images.unsplash.com/photo-1596472537353-3a88f1cd94fa?w=800&q=80" },
  { title: "Blonde Balayage", category: "Hair", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80" },
  { title: "Editorial Glam", category: "Makeup", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80" },
  { title: "Minimalist Gel Art", category: "Nails", image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80" },
  { title: "Classic Sangeet Look", category: "Bridal", image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80" },
  { title: "Textured Bob Cut", category: "Hair", image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80" },
  { title: "Soft Glam Night", category: "Makeup", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=800&q=80" },
  { title: "Modern Reception Look", category: "Bridal", image: "https://images.unsplash.com/photo-1546167889-0b425305d069?w=800&q=80" },
  { title: "Chrome Extensions", category: "Nails", image: "https://images.unsplash.com/photo-1632345031635-931340421362?w=800&q=80" },
];

// ─── TESTIMONIALS DATA ──────────────────────────────────────────
const testimonialsData = [
  {
    name: "Priya Sharma",
    role: "Bridal Makeup",
    text: "They made my wedding day unforgettable. The makeup stayed flawless for hours and I felt like an absolute queen.",
    rating: 5,
  },
  {
    name: "Neha Verma",
    role: "Hair Spa & Styling",
    text: "My hair has never felt this healthy and luxurious. The staff really understands what suits your face & personality.",
    rating: 5,
  },
  {
    name: "Simran Kaur",
    role: "Skin & Glow",
    text: "From dull skin to a radiant glow in just a few sessions. The ambiance, music, everything feels so premium.",
    rating: 5,
  },
];

// ─── PACKAGES DATA ──────────────────────────────────────────────
const packagesData = [
  {
    name: "Bridal Royal Package",
    price: "₹18,999",
    duration: "Full Day • On-location",
    features: ["HD Bridal Makeup & Hair", "Draping & Jewellery Setting", "Pre-bridal skin prep session", "Touch-up kit for the bride"],
    isHighlighted: true,
  },
  {
    name: "Signature Glow Facial",
    price: "₹2,999",
    duration: "90 Minutes",
    features: ["Deep cleansing & exfoliation", "Glow-boosting mask & massage", "Hydrating serum infusion", "Custom after-care recommendation"],
    isHighlighted: false,
  },
  {
    name: "Luxe Hair Spa",
    price: "₹3,499",
    duration: "120 Minutes",
    features: ["Scalp analysis & consultation", "Intense repair hair spa", "Blow dry & soft curls", "Homecare routine guide"],
    isHighlighted: false,
  },
];

// ─── SEED FUNCTION ──────────────────────────────────────────────
const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB Connected for seeding');

    // Clear existing data (except appointments)
    await Service.deleteMany({});
    await Portfolio.deleteMany({});
    await Testimonial.deleteMany({});
    await Package.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert seed data
    await Service.insertMany(servicesData);
    console.log(`✅ Seeded ${servicesData.length} services`);

    await Portfolio.insertMany(portfolioData);
    console.log(`✅ Seeded ${portfolioData.length} portfolio items`);

    await Testimonial.insertMany(testimonialsData);
    console.log(`✅ Seeded ${testimonialsData.length} testimonials`);

    await Package.insertMany(packagesData);
    console.log(`✅ Seeded ${packagesData.length} packages`);

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding Error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
